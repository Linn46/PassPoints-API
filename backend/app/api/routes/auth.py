from uuid import UUID
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Query, Response
from sqlalchemy.orm import Session

from app.api.dependencies.authentication import get_current_user
from app.api.schemas.auth import (
    AuthenticationResponse,
    AuthenticationSummaryResponse,
    AuthenticationTimelineResponse,
    AuthenticationAccessErrorsResponse,
    ChangeGraphicalPasswordRequest,
    GraphicalCredentialProofRequest,
    LoginHistoryResponse,
    LoginImagesRequest,
    LoginImagesResponse,
    LoginRequest,
    RegisterRequest,
    RegisterRepetitionRequest,
    RepetitionAttemptResponse,
    RepetitionHistoryResponse,
    RegistrationProgressResponse,
    SecurityStatusResponse,
    UserResponse,
)
from app.infrastructure.database.models.user import User
from app.application.auth.image_selection import (
    InsufficientImageCatalogError,
    RegisteredImageUnavailableError,
)
from app.application.auth.service import (
    AuthService,
    DuplicateAccountError,
    InvalidAuthenticationError,
    InvalidRegistrationError,
    InvalidSelectionError,
    RegistrationProgress,
)
from app.application.auth.tokens import ACCESS_TOKEN_TTL_SECONDS, TokenConfigurationError
from app.infrastructure.database.session import get_db_session


router = APIRouter(prefix="/auth", tags=["Authentication"])


def get_auth_service(
    session: Annotated[Session, Depends(get_db_session)],
) -> AuthService:
    return AuthService(session)


def make_response(user, token: str, expires_in: int) -> AuthenticationResponse:
    return AuthenticationResponse(
        access_token=token,
        expires_in=expires_in,
        user=UserResponse(id=str(user.id), username=user.username, email=user.email),
    )


def make_registration_progress(
    progress: RegistrationProgress,
) -> RegistrationProgressResponse:
    if progress.user is not None and progress.user.email is None:
        return RegistrationProgressResponse(
            id=str(progress.user.id),
            username=progress.user.username,
        )
    return RegistrationProgressResponse(
        registration_id=str(progress.registration_id),
        completed=progress.user is not None,
        attempt_correct=progress.attempt_correct,
        consecutive_successes=progress.consecutive_successes,
        required_successes=3,
        access_token=progress.token,
        expires_in=ACCESS_TOKEN_TTL_SECONDS if progress.token else None,
        user=(
            UserResponse(
                id=str(progress.user.id),
                username=progress.user.username,
                email=progress.user.email,
            )
            if progress.user is not None
            else None
        ),
    )


@router.post(
    "/register",
    response_model=RegistrationProgressResponse,
    status_code=201,
    response_model_exclude_none=True,
)
def register(
    request: RegisterRequest,
    service: Annotated[AuthService, Depends(get_auth_service)],
) -> RegistrationProgressResponse:
    try:
        points = [(point.x, point.y) for point in request.points]
        staged_registration = (
            request.repetition_count is not None
            or (request.email is not None and request.confirmation_points is None)
        )
        if staged_registration:
            assert request.email is not None
            progress = service.start_registration(
                request.username,
                request.email,
                request.image_id,
                request.image_width,
                request.image_height,
                points,
                request.evaluate_security,
            )
        else:
            progress = service.register_immediately(
                request.username,
                request.email,
                request.image_id,
                request.image_width,
                request.image_height,
                points,
                [
                    [(point.x, point.y) for point in confirmation]
                    for confirmation in (request.confirmation_points or [])
                ],
                request.password,
                request.evaluate_security,
            )
    except DuplicateAccountError as error:
        raise HTTPException(
            status_code=409,
            detail="Username or email already registered.",
        ) from error
    except InvalidSelectionError as error:
        raise HTTPException(
            422, str(error) or "Invalid Passpoints selection."
        ) from error
    except TokenConfigurationError as error:
        raise HTTPException(
            503,
            "Authentication is not configured. Set AUTH_TOKEN_SECRET to at least 32 bytes and restart the API.",
        ) from error
    return make_registration_progress(progress)


@router.post(
    "/register/{registration_id}/repetitions",
    response_model=RegistrationProgressResponse,
)
def register_repetition(
    registration_id: UUID,
    request: RegisterRepetitionRequest,
    service: Annotated[AuthService, Depends(get_auth_service)],
) -> RegistrationProgressResponse:
    try:
        progress = service.register_repetition(
            registration_id, [(point.x, point.y) for point in request.points]
        )
    except InvalidRegistrationError as error:
        raise HTTPException(404, "Registration session not found or already completed.") from error
    except DuplicateAccountError as error:
        raise HTTPException(
            status_code=409,
            detail="Username or email already registered.",
        ) from error
    except TokenConfigurationError as error:
        raise HTTPException(
            503,
            "Authentication is not configured. Set AUTH_TOKEN_SECRET to at least 32 bytes and restart the API.",
        ) from error
    return make_registration_progress(progress)


@router.delete("/register/{registration_id}", status_code=204)
def cancel_registration(
    registration_id: UUID,
    service: Annotated[AuthService, Depends(get_auth_service)],
) -> Response:
    service.cancel_registration(registration_id)
    return Response(status_code=204)


@router.get("/repetition-history", response_model=RepetitionHistoryResponse)
def repetition_history(
    user: Annotated[User, Depends(get_current_user)],
    service: Annotated[AuthService, Depends(get_auth_service)],
) -> RepetitionHistoryResponse:
    attempts = service.get_repetition_history(user.id)
    if attempts is None:
        return RepetitionHistoryResponse(
            has_history=False,
            attempts=[],
            total_attempts=0,
            failures=0,
            attempts_to_goal=None,
        )
    response_attempts = [
        RepetitionAttemptResponse(
            attempt_number=attempt.attempt_number,
            is_correct=attempt.is_correct,
            consecutive_successes=attempt.consecutive_successes,
            created_at=attempt.created_at,
        )
        for attempt in attempts
    ]
    return RepetitionHistoryResponse(
        has_history=bool(response_attempts),
        attempts=response_attempts,
        total_attempts=len(response_attempts),
        failures=sum(not attempt.is_correct for attempt in attempts),
        attempts_to_goal=next(
            (
                attempt.attempt_number
                for attempt in attempts
                if attempt.consecutive_successes >= 3
            ),
            None,
        ),
    )


@router.get("/security-status", response_model=SecurityStatusResponse)
def security_status(
    user: Annotated[User, Depends(get_current_user)],
    service: Annotated[AuthService, Depends(get_auth_service)],
) -> SecurityStatusResponse:
    try:
        return SecurityStatusResponse(**service.security_status(user.id))
    except InvalidAuthenticationError as error:
        raise HTTPException(404, "Active graphical credential not found.") from error


@router.post("/security-evaluation", response_model=SecurityStatusResponse)
def evaluate_security(
    user: Annotated[User, Depends(get_current_user)],
    service: Annotated[AuthService, Depends(get_auth_service)],
) -> SecurityStatusResponse:
    try:
        return SecurityStatusResponse(**service.evaluate_current_security(user.id))
    except InvalidAuthenticationError as error:
        raise HTTPException(404, "Active graphical credential not found.") from error
    except TokenConfigurationError as error:
        raise HTTPException(503, "Authentication is not configured.") from error


@router.post("/change-graphical-password", status_code=204)
def change_graphical_password(
    request: ChangeGraphicalPasswordRequest,
    user: Annotated[User, Depends(get_current_user)],
    service: Annotated[AuthService, Depends(get_auth_service)],
) -> Response:
    try:
        service.change_graphical_password(
            user,
            request.current_image_id,
            request.current_image_width,
            request.current_image_height,
            [(point.x, point.y) for point in request.current_points],
            request.image_id,
            request.image_width,
            request.image_height,
            [(point.x, point.y) for point in request.points],
            [
                [(point.x, point.y) for point in sequence]
                for sequence in request.confirmation_points
            ],
            request.evaluate_security,
        )
    except InvalidAuthenticationError as error:
        raise HTTPException(401, "Current graphical password is invalid.") from error
    except InvalidSelectionError as error:
        raise HTTPException(422, str(error) or "Invalid graphical password.") from error
    return Response(status_code=204)


@router.post("/verify-graphical-credential", status_code=204)
def verify_graphical_credential(
    request: GraphicalCredentialProofRequest,
    user: Annotated[User, Depends(get_current_user)],
    service: Annotated[AuthService, Depends(get_auth_service)],
) -> Response:
    try:
        service.verify_graphical_credential(
            user.id,
            request.image_id,
            request.image_width,
            request.image_height,
            [(point.x, point.y) for point in request.points],
        )
    except InvalidAuthenticationError as error:
        raise HTTPException(401, "Current graphical password is invalid.") from error
    return Response(status_code=204)


@router.get(
    "/statistics/summary", response_model=AuthenticationSummaryResponse
)
def authentication_summary(
    user: Annotated[User, Depends(get_current_user)],
    service: Annotated[AuthService, Depends(get_auth_service)],
) -> AuthenticationSummaryResponse:
    return AuthenticationSummaryResponse(
        **service.authentication_summary(user.id)
    )


@router.get("/statistics/history", response_model=LoginHistoryResponse)
def authentication_history(
    user: Annotated[User, Depends(get_current_user)],
    service: Annotated[AuthService, Depends(get_auth_service)],
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=20, ge=1, le=100),
) -> LoginHistoryResponse:
    items, total = service.authentication_history(user.id, page, page_size)
    return LoginHistoryResponse(items=items, page=page, page_size=page_size, total=total)


@router.get(
    "/statistics/timeline", response_model=AuthenticationTimelineResponse
)
def authentication_timeline(
    user: Annotated[User, Depends(get_current_user)],
    service: Annotated[AuthService, Depends(get_auth_service)],
    days: int = Query(default=30, ge=7, le=365),
) -> AuthenticationTimelineResponse:
    return AuthenticationTimelineResponse(
        days=service.authentication_timeline(user.id, days)
    )


@router.get(
    "/statistics/access-errors",
    response_model=AuthenticationAccessErrorsResponse,
)
def authentication_access_errors(
    user: Annotated[User, Depends(get_current_user)],
    service: Annotated[AuthService, Depends(get_auth_service)],
) -> AuthenticationAccessErrorsResponse:
    return AuthenticationAccessErrorsResponse(
        failed_attempts_before_access=service.authentication_access_errors(user.id)
    )


@router.post("/login-images", response_model=LoginImagesResponse)
def login_images(
    request: LoginImagesRequest,
    service: Annotated[AuthService, Depends(get_auth_service)],
) -> LoginImagesResponse:
    try:
        image_ids = service.login_image_options(request.email, request.image_ids)
    except InsufficientImageCatalogError as error:
        raise HTTPException(
            422, "At least three different images are required."
        ) from error
    except RegisteredImageUnavailableError as error:
        raise HTTPException(
            409, "The registered image is unavailable in the current catalog."
        ) from error
    return LoginImagesResponse(image_ids=image_ids)


@router.post("/login", response_model=AuthenticationResponse)
def login(
    request: LoginRequest,
    service: Annotated[AuthService, Depends(get_auth_service)],
) -> AuthenticationResponse:
    try:
        identifier = (request.email or request.username or "").strip()
        user, token, expires_in = service.login(
            identifier,
            request.image_id,
            request.image_width,
            request.image_height,
            [(point.x, point.y) for point in request.points],
            request.password,
        )
    except InvalidAuthenticationError as error:
        raise HTTPException(401, "Invalid credentials.") from error
    except TokenConfigurationError as error:
        raise HTTPException(
            503,
            "Authentication is not configured. Set AUTH_TOKEN_SECRET to at least 32 bytes and restart the API.",
        ) from error
    return make_response(user, token, expires_in)
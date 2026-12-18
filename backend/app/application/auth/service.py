from dataclasses import dataclass
from datetime import datetime, timedelta, timezone
from uuid import UUID, uuid4

from sqlalchemy import case, func, or_, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.application.analysis.service import AnalysisService as PatternAnalysisService
from app.application.auth.credential_security import hash_secret, verify_secret
from app.application.auth.image_selection import select_login_images
from app.application.auth.tokens import (
    ACCESS_TOKEN_TTL_SECONDS,
    TokenConfigurationError,
    create_access_token,
)
from app.application.passpoints.method import DEFAULT_TOLERANCE_RADIUS, Passpoints
from app.core.config.settings import settings
from app.domain.point import Point
from app.infrastructure.database.models.graphical_password import GraphicalPassword
from app.infrastructure.database.models.login_attempt import LoginAttempt
from app.infrastructure.database.models.registration import (
    RegistrationAttempt,
    RegistrationDraft,
)
from app.infrastructure.database.models.user import User
from app.infrastructure.database.repositories.graphical_password_repository import (
    GraphicalPasswordRepository,
)
from app.infrastructure.database.repositories.user_repository import UserRepository


class DuplicateAccountError(ValueError):
    pass


class InvalidSelectionError(ValueError):
    pass


class InvalidAuthenticationError(ValueError):
    pass


class InvalidRegistrationError(ValueError):
    pass


@dataclass(frozen=True)
class RegistrationProgress:
    registration_id: UUID
    consecutive_successes: int
    attempt_correct: bool
    user: User | None = None
    token: str | None = None


class AuthService:
    def __init__(self, session: Session, token_secret: str | None = None) -> None:
        self._session = session
        self._users = UserRepository(session)
        self._credentials = GraphicalPasswordRepository(session)
        self._token_secret = settings.auth_token_secret if token_secret is None else token_secret

    def _registration_drafts_available(self) -> bool:
        bind = self._session.get_bind()
        if bind is None:
            return False
        try:
            with bind.connect() as connection:
                return connection.dialect.has_table(connection, "registration_drafts")
        except Exception:
            return False

    def start_registration(
        self,
        username: str,
        email: str,
        image_id: str,
        image_width: int,
        image_height: int,
        points: list[tuple[float, float]],
        evaluate_security: bool = False,
    ) -> RegistrationProgress:
        if self._users.get_by_username(username) or self._users.get_by_email(email):
            raise DuplicateAccountError
        if len(self._token_secret.encode("utf-8")) < 32:
            raise TokenConfigurationError(
                "AUTH_TOKEN_SECRET must contain at least 32 bytes."
            )
        pending_drafts = (
            list(
                self._session.scalars(
                    select(RegistrationDraft)
                    .where(
                        RegistrationDraft.is_completed.is_(False),
                        or_(
                            RegistrationDraft.username == username,
                            RegistrationDraft.email == email,
                        ),
                    )
                    .order_by(RegistrationDraft.created_at.desc())
                )
            )
            if self._registration_drafts_available()
            else []
        )
        for draft in pending_drafts:
            if (
                draft.username == username
                and draft.email == email
                and draft.verifier is not None
                and draft.encrypted_points is not None
                and draft.image_id == image_id
                and draft.image_width == image_width
                and draft.image_height == image_height
                and Passpoints.verify_credential(
                    image_id,
                    image_width,
                    image_height,
                    points,
                    draft.verifier,
                    draft.encrypted_points,
                    draft.tolerance_radius,
                    self._token_secret,
                )
            ):
                draft.security_evaluation_requested = (
                    draft.security_evaluation_requested or evaluate_security
                )
                self._session.commit()
                return RegistrationProgress(
                    draft.id, draft.consecutive_successes, True
                )
        if pending_drafts:
            raise DuplicateAccountError
        try:
            verifier = Passpoints.create_credential(
                image_id,
                image_width,
                image_height,
                points,
                DEFAULT_TOLERANCE_RADIUS,
            )
            encrypted_points = Passpoints.encrypt_points(
                image_id,
                image_width,
                image_height,
                points,
                self._token_secret,
                DEFAULT_TOLERANCE_RADIUS,
            )
            weak_analysis = self._validate_password_strength(
                image_width, image_height, points
            )
            if weak_analysis.security.is_weak:
                raise InvalidSelectionError("The graphical password is too weak.")
        except InvalidSelectionError:
            raise
        except ValueError as error:
            raise InvalidSelectionError from error

        draft = RegistrationDraft(
            username=username,
            email=email,
            image_id=image_id,
            image_width=image_width,
            image_height=image_height,
            verifier=verifier,
            tolerance_radius=DEFAULT_TOLERANCE_RADIUS,
            encrypted_points=encrypted_points,
            consecutive_successes=1,
            attempt_count=1,
            security_evaluation_requested=evaluate_security,
        )
        try:
            self._session.add(draft)
            self._session.flush()
            self._session.add(
                RegistrationAttempt(
                    registration_id=draft.id,
                    attempt_number=1,
                    is_correct=True,
                    consecutive_successes=1,
                )
            )
            self._session.commit()
        except IntegrityError as error:
            self._session.rollback()
            raise DuplicateAccountError from error
        except BaseException:
            self._session.rollback()
            raise
        return RegistrationProgress(draft.id, 1, True)

    def register_immediately(
        self,
        username: str,
        email: str | None,
        image_id: str,
        image_width: int,
        image_height: int,
        points: list[tuple[float, float]],
        confirmation_points: list[list[tuple[float, float]]],
        password: str | None = None,
        evaluate_security: bool = False,
    ) -> RegistrationProgress:
        pending_draft = (
            self._session.scalar(
                select(RegistrationDraft.id).where(
                    RegistrationDraft.is_completed.is_(False),
                    or_(
                        RegistrationDraft.username == username,
                        RegistrationDraft.email == email,
                    ),
                )
            )
            if self._registration_drafts_available()
            else None
        )
        if (
            self._users.get_by_username(username)
            or (email is not None and self._users.get_by_email(email))
            or pending_draft is not None
        ):
            raise DuplicateAccountError
        if len(self._token_secret.encode("utf-8")) < 32:
            raise TokenConfigurationError(
                "AUTH_TOKEN_SECRET must contain at least 32 bytes."
            )
        try:
            starting_verifier = Passpoints.create_credential(
                image_id,
                image_width,
                image_height,
                points,
                DEFAULT_TOLERANCE_RADIUS,
            )
            starting_encrypted_points = Passpoints.encrypt_points(
                image_id,
                image_width,
                image_height,
                points,
                self._token_secret,
                DEFAULT_TOLERANCE_RADIUS,
            )
            max_deviation = 0.0
            tolerance_radius = DEFAULT_TOLERANCE_RADIUS
            for confirmation in confirmation_points:
                measured = Passpoints.measure_repetition_deviations(
                    image_id,
                    image_width,
                    image_height,
                    confirmation,
                    starting_verifier,
                    starting_encrypted_points,
                    DEFAULT_TOLERANCE_RADIUS,
                    self._token_secret,
                )
                if measured is None:
                    raise InvalidSelectionError(
                        "The graphical password must be repeated consistently two more times."
                    )
                reference_points, deviations = measured
                max_safe_radius = Passpoints.max_safe_tolerance_radius(
                    reference_points
                )
                if any(deviation > max_safe_radius for deviation in deviations):
                    raise InvalidSelectionError(
                        "The graphical password must be repeated consistently two more times."
                    )
                max_deviation = max(max_deviation, max(deviations))
            tolerance_radius = Passpoints.estimate_tolerance_radius(
                max_deviation, points
            )
            verifier = Passpoints.create_credential(
                image_id, image_width, image_height, points, tolerance_radius
            )
            encrypted_points = Passpoints.encrypt_points(
                image_id,
                image_width,
                image_height,
                points,
                self._token_secret,
                tolerance_radius,
            )
            weak_analysis = self._validate_password_strength(
                image_width, image_height, points
            )
            if weak_analysis.security.is_weak:
                raise InvalidSelectionError("The graphical password is too weak.")
        except InvalidSelectionError:
            raise
        except ValueError as error:
            raise InvalidSelectionError from error

        password_hash = hash_secret(password) if password is not None else verifier
        user = User(
            username=username,
            email=email,
            password_hash=password_hash,
            graphical_password_repetition_count=2,
            graphical_password_verified=True,
        )
        credential = GraphicalPassword(
            user=user,
            image_id=image_id,
            image_width=image_width,
            image_height=image_height,
            verifier=verifier,
            encrypted_points=encrypted_points,
            tolerance_radius=tolerance_radius,
        )
        if evaluate_security:
            self._store_security_evaluation(
                credential, image_width, image_height, points
            )
        self._session.add(credential)
        try:
            self._session.flush()
            token = create_access_token(
                user.id, user.username, self._token_secret, user.token_version
            )
            self._session.commit()
        except IntegrityError as error:
            self._session.rollback()
            raise DuplicateAccountError from error
        except BaseException:
            self._session.rollback()
            raise
        return RegistrationProgress(user.id, 3, True, user, token)

    @staticmethod
    def _validate_password_strength(
        image_width: int,
        image_height: int,
        points: list[tuple[float, float]],
    ):
        analysis = PatternAnalysisService()
        domain_points = [Point(x=x, y=y) for x, y in points]
        result = analysis.analyze(
            points=domain_points,
            image_width=image_width,
            image_height=image_height,
            method="delaunay_statistical",
        )
        return result

    @staticmethod
    def _security_result_payload(result) -> dict:
        security = result.security
        return {
            "is_weak": security.is_weak,
            "level": security.level,
            "patterns": list(security.patterns),
            "title": security.title,
            "explanation": security.explanation,
            "pattern_details": [
                {
                    "pattern_id": detail.pattern_id,
                    "methods": list(detail.methods),
                }
                for detail in security.pattern_details
            ],
        }

    def _store_security_evaluation(
        self,
        credential: GraphicalPassword,
        image_width: int,
        image_height: int,
        points: list[tuple[float, float]],
    ) -> None:
        result = self._validate_password_strength(image_width, image_height, points)
        credential.security_status = "weak" if result.security.is_weak else "strong"
        credential.security_evaluated_at = datetime.now(timezone.utc)
        credential.security_analysis = self._security_result_payload(result)

    def security_status(self, user_id: UUID) -> dict:
        credential = next(
            (
                item
                for item in self._credentials.list_by_user(user_id)
                if item.is_active
            ),
            None,
        )
        if credential is None:
            raise InvalidAuthenticationError
        return {
            "status": credential.security_status,
            "evaluated_at": credential.security_evaluated_at,
            "analysis": credential.security_analysis,
        }

    def evaluate_current_security(self, user_id: UUID) -> dict:
        credential = next(
            (
                item
                for item in self._credentials.list_by_user(user_id)
                if item.is_active
            ),
            None,
        )
        if credential is None or credential.encrypted_points is None:
            raise InvalidAuthenticationError
        try:
            points = Passpoints.decrypt_points(
                credential.image_id,
                credential.image_width,
                credential.image_height,
                credential.encrypted_points,
                self._token_secret,
                credential.tolerance_radius,
            )
            self._store_security_evaluation(
                credential,
                credential.image_width,
                credential.image_height,
                points,
            )
            self._session.commit()
        except BaseException:
            self._session.rollback()
            raise
        return self.security_status(user_id)

    def change_graphical_password(
        self,
        user: User,
        current_image_id: str,
        current_image_width: int,
        current_image_height: int,
        current_points: list[tuple[float, float]],
        image_id: str,
        image_width: int,
        image_height: int,
        points: list[tuple[float, float]],
        confirmation_points: list[list[tuple[float, float]]],
        evaluate_security: bool = False,
    ) -> None:
        locked_user = self._session.scalar(
            select(User)
            .where(User.id == user.id)
            .with_for_update()
        )
        if locked_user is None or not locked_user.is_active:
            raise InvalidAuthenticationError
        user = locked_user
        current_credentials = self._credentials.list_active_by_user_and_image(
            user.id, current_image_id
        )
        current_credential = next(
            (
                credential
                for credential in current_credentials
                if credential.image_width == current_image_width
                and credential.image_height == current_image_height
                and Passpoints.verify_credential(
                    current_image_id,
                    current_image_width,
                    current_image_height,
                    current_points,
                    credential.verifier,
                    credential.encrypted_points,
                    credential.tolerance_radius,
                    self._token_secret,
                )
            ),
            None,
        )
        if current_credential is None:
            raise InvalidAuthenticationError
        if len(confirmation_points) != 2:
            raise InvalidSelectionError("Two confirmation sequences are required.")

        try:
            starting_verifier = Passpoints.create_credential(
                image_id, image_width, image_height, points
            )
            starting_encrypted = Passpoints.encrypt_points(
                image_id,
                image_width,
                image_height,
                points,
                self._token_secret,
            )
            max_deviation = 0.0
            reference_points = points
            for confirmation in confirmation_points:
                measured = Passpoints.measure_repetition_deviations(
                    image_id,
                    image_width,
                    image_height,
                    confirmation,
                    starting_verifier,
                    starting_encrypted,
                    DEFAULT_TOLERANCE_RADIUS,
                    self._token_secret,
                )
                if measured is None:
                    raise InvalidSelectionError(
                        "The new graphical password must be repeated consistently."
                    )
                reference_points, deviations = measured
                max_safe_radius = Passpoints.max_safe_tolerance_radius(
                    reference_points
                )
                if any(deviation > max_safe_radius for deviation in deviations):
                    raise InvalidSelectionError(
                        "The new graphical password must be repeated consistently."
                    )
                max_deviation = max(max_deviation, max(deviations))
            tolerance_radius = Passpoints.estimate_tolerance_radius(
                max_deviation, reference_points
            )
            verifier = Passpoints.create_credential(
                image_id,
                image_width,
                image_height,
                reference_points,
                tolerance_radius,
            )
            encrypted_points = Passpoints.encrypt_points(
                image_id,
                image_width,
                image_height,
                reference_points,
                self._token_secret,
                tolerance_radius,
            )
        except InvalidSelectionError:
            raise
        except ValueError as error:
            raise InvalidSelectionError from error

        current_credential.is_active = False
        new_credential = GraphicalPassword(
            user=user,
            image_id=image_id,
            image_width=image_width,
            image_height=image_height,
            verifier=verifier,
            encrypted_points=encrypted_points,
            tolerance_radius=tolerance_radius,
        )
        user.password_hash = verifier
        user.graphical_password_verified = True
        user.graphical_password_repetition_count = 2
        user.token_version += 1
        if evaluate_security:
            self._store_security_evaluation(
                new_credential, image_width, image_height, reference_points
            )
        self._session.add(new_credential)
        try:
            self._session.commit()
        except BaseException:
            self._session.rollback()
            raise

    def verify_graphical_credential(
        self,
        user_id: UUID,
        image_id: str,
        image_width: int,
        image_height: int,
        points: list[tuple[float, float]],
    ) -> None:
        credentials = self._credentials.list_active_by_user_and_image(
            user_id, image_id
        )
        if not any(
            credential.image_width == image_width
            and credential.image_height == image_height
            and Passpoints.verify_credential(
                image_id,
                image_width,
                image_height,
                points,
                credential.verifier,
                credential.encrypted_points,
                credential.tolerance_radius,
                self._token_secret,
            )
            for credential in credentials
        ):
            raise InvalidAuthenticationError

    def register_repetition(
        self, registration_id: UUID, points: list[tuple[float, float]]
    ) -> RegistrationProgress:
        draft = self._session.get(RegistrationDraft, registration_id)
        if draft is None or draft.is_completed or draft.verifier is None:
            raise InvalidRegistrationError

        measured = Passpoints.measure_repetition_deviations(
            draft.image_id,
            draft.image_width,
            draft.image_height,
            points,
            draft.verifier,
            draft.encrypted_points,
            draft.tolerance_radius,
            self._token_secret,
        )
        reference_points, deviations = measured if measured is not None else ([], [])
        max_safe_radius = (
            Passpoints.max_safe_tolerance_radius(reference_points)
            if reference_points
            else 0
        )
        is_correct = bool(deviations) and all(
            deviation <= max_safe_radius for deviation in deviations
        )
        draft.consecutive_successes = (
            draft.consecutive_successes + 1 if is_correct else 0
        )
        if is_correct:
            draft.max_successful_deviation = max(
                draft.max_successful_deviation,
                max(deviations),
            )
        else:
            draft.max_successful_deviation = 0
        draft.attempt_count += 1
        self._session.add(
            RegistrationAttempt(
                registration_id=draft.id,
                attempt_number=draft.attempt_count,
                is_correct=is_correct,
                consecutive_successes=draft.consecutive_successes,
            )
        )

        user = None
        token = None
        if draft.consecutive_successes == 3:
            if (
                self._users.get_by_username(draft.username)
                or self._users.get_by_email(draft.email)
            ):
                self._session.rollback()
                raise DuplicateAccountError
            tolerance_radius = Passpoints.estimate_tolerance_radius(
                draft.max_successful_deviation,
                reference_points,
            )
            verifier = Passpoints.create_credential(
                draft.image_id,
                draft.image_width,
                draft.image_height,
                reference_points,
                tolerance_radius,
            )
            encrypted_points = Passpoints.encrypt_points(
                draft.image_id,
                draft.image_width,
                draft.image_height,
                reference_points,
                self._token_secret,
                tolerance_radius,
            )
            user = User(
                username=draft.username,
                email=draft.email,
                password_hash=verifier,
                graphical_password_repetition_count=draft.consecutive_successes - 1,
                graphical_password_verified=True,
            )
            credential = GraphicalPassword(
                user=user,
                image_id=draft.image_id,
                image_width=draft.image_width,
                image_height=draft.image_height,
                verifier=verifier,
                encrypted_points=encrypted_points,
                tolerance_radius=tolerance_radius,
            )
            self._session.add(credential)
            if draft.security_evaluation_requested:
                self._store_security_evaluation(
                    credential,
                    draft.image_width,
                    draft.image_height,
                    reference_points,
                )
            draft.is_completed = True
            draft.verifier = None
            try:
                self._session.flush()
                draft.user_id = user.id
                token = create_access_token(
                    user.id, user.username, self._token_secret, user.token_version
                )
                self._session.commit()
            except IntegrityError as error:
                self._session.rollback()
                raise DuplicateAccountError from error
            except BaseException:
                self._session.rollback()
                raise
        else:
            self._session.commit()

        return RegistrationProgress(
            draft.id,
            draft.consecutive_successes,
            is_correct,
            user,
            token,
        )

    def cancel_registration(self, registration_id: UUID) -> None:
        draft = self._session.get(RegistrationDraft, registration_id)
        if draft is not None and not draft.is_completed:
            self._session.delete(draft)
            self._session.commit()

    def get_repetition_history(
        self, user_id: UUID
    ) -> list[RegistrationAttempt] | None:
        registration_id = self._session.scalar(
            select(RegistrationDraft.id)
            .where(
                RegistrationDraft.user_id == user_id,
                RegistrationDraft.is_completed.is_(True),
            )
            .order_by(RegistrationDraft.created_at.desc())
            .limit(1)
        )
        if registration_id is None:
            return None
        return list(
            self._session.scalars(
                select(RegistrationAttempt)
                .where(RegistrationAttempt.registration_id == registration_id)
                .order_by(RegistrationAttempt.attempt_number)
            )
        )

    def login_image_options(
        self, email: str, catalog_image_ids: list[str]
    ) -> list[str]:
        user = self._users.get_by_email(email)
        registered_image_id = None
        if user is not None and user.is_active:
            credentials = self._credentials.list_by_user(user.id)
            active_credential = next(
                (credential for credential in credentials if credential.is_active),
                None,
            )
            if active_credential is not None:
                registered_image_id = active_credential.image_id
        return select_login_images(catalog_image_ids, registered_image_id)

    def login(
        self,
        identifier: str,
        image_id: str,
        image_width: int,
        image_height: int,
        points: list[tuple[float, float]],
        password: str | None = None,
    ) -> tuple[User, str, int]:
        user = (
            self._users.get_by_email(identifier)
            if "@" in identifier
            else self._users.get_by_username(identifier)
        )
        if user is None or not user.is_active:
            self._record_login_attempt(user.id if user is not None else None, False)
            raise InvalidAuthenticationError
        if password is not None:
            if user.password_hash is None or not verify_secret(password, user.password_hash):
                self._record_login_attempt(user.id, False)
                raise InvalidAuthenticationError
        credentials = self._credentials.list_active_by_user_and_image(user.id, image_id)
        if len(self._token_secret.encode("utf-8")) < 32:
            self._record_login_attempt(user.id, False)
            raise TokenConfigurationError(
                "AUTH_TOKEN_SECRET must contain at least 32 bytes."
            )
        matching_credential = next(
            (
                credential
                for credential in credentials
                if Passpoints.verify_credential(
                    image_id,
                    image_width,
                    image_height,
                    points,
                    credential.verifier,
                    credential.encrypted_points,
                    credential.tolerance_radius,
                    self._token_secret,
                )
            ),
            None,
        )
        if matching_credential is None:
            self._record_login_attempt(user.id, False)
            raise InvalidAuthenticationError
        if user.password_hash is None and password is None:
            user.password_hash = matching_credential.verifier
        self._session.add(LoginAttempt(user_id=user.id, successful=True))
        token = create_access_token(
            user.id, user.username, self._token_secret, user.token_version
        )
        self._session.commit()
        return user, token, ACCESS_TOKEN_TTL_SECONDS

    def _record_login_attempt(self, user_id: UUID | None, successful: bool) -> None:
        self._session.add(LoginAttempt(user_id=user_id, successful=successful))
        self._session.commit()

    def authentication_summary(self, user_id: UUID) -> dict:
        total, successes, last_login = self._session.execute(
            select(
                func.count(LoginAttempt.id),
                func.coalesce(
                    func.sum(case((LoginAttempt.successful.is_(True), 1), else_=0)),
                    0,
                ),
                func.max(
                    case(
                        (LoginAttempt.successful.is_(True), LoginAttempt.attempted_at)
                    )
                ),
            ).where(LoginAttempt.user_id == user_id)
        ).one()
        successes = int(successes)
        total = int(total)
        return {
            "total_attempts": total,
            "successful_attempts": successes,
            "failed_attempts": total - successes,
            "success_rate": round(successes * 100 / total, 2) if total else 0.0,
            "last_login_at": last_login,
        }

    def authentication_history(
        self, user_id: UUID, page: int, page_size: int
    ) -> tuple[list[dict], int]:
        attempts = (
            select(
                LoginAttempt.id,
                LoginAttempt.attempted_at,
                LoginAttempt.successful,
                func.sum(
                    case((LoginAttempt.successful.is_(False), 1), else_=0)
                )
                .over(
                    order_by=(LoginAttempt.attempted_at, LoginAttempt.id),
                    rows=(None, 0),
                )
                .label("cumulative_failures"),
            )
            .where(LoginAttempt.user_id == user_id)
            .subquery()
        )
        last_success_failures = func.max(
            case(
                (attempts.c.successful.is_(True), attempts.c.cumulative_failures)
            )
        ).over(
            order_by=(attempts.c.attempted_at, attempts.c.id),
            rows=(None, -1),
        )
        rows = self._session.execute(
            select(
                attempts.c.attempted_at,
                attempts.c.successful,
                case(
                    (
                        attempts.c.successful.is_(True),
                        attempts.c.cumulative_failures
                        - func.coalesce(last_success_failures, 0),
                    ),
                    else_=0,
                ).label("failed_before_access"),
            )
            .order_by(attempts.c.attempted_at.desc(), attempts.c.id.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        ).all()
        total = int(
            self._session.scalar(
                select(func.count(LoginAttempt.id)).where(
                    LoginAttempt.user_id == user_id
                )
            )
            or 0
        )
        return (
            [
                {
                    "attempted_at": row.attempted_at,
                    "successful": row.successful,
                    "failed_before_access": int(row.failed_before_access or 0),
                }
                for row in rows
            ],
            total,
        )

    def authentication_timeline(self, user_id: UUID, days: int) -> list[dict]:
        date_bucket = func.date(LoginAttempt.attempted_at).label("date")
        rows = self._session.execute(
            select(
                date_bucket,
                func.sum(case((LoginAttempt.successful.is_(True), 1), else_=0)),
                func.sum(case((LoginAttempt.successful.is_(False), 1), else_=0)),
            )
            .where(
                LoginAttempt.user_id == user_id,
                LoginAttempt.attempted_at
                >= datetime.now(timezone.utc) - timedelta(days=days),
            )
            .group_by(date_bucket)
            .order_by(date_bucket)
        ).all()
        return [
            {
                "date": str(row[0]),
                "successful_attempts": int(row[1] or 0),
                "failed_attempts": int(row[2] or 0),
            }
            for row in rows
        ]

    def authentication_access_errors(self, user_id: UUID) -> list[int]:
        attempts = (
            select(
                LoginAttempt.id,
                LoginAttempt.attempted_at,
                LoginAttempt.successful,
                func.sum(
                    case((LoginAttempt.successful.is_(False), 1), else_=0)
                )
                .over(
                    order_by=(LoginAttempt.attempted_at, LoginAttempt.id),
                    rows=(None, 0),
                )
                .label("cumulative_failures"),
            )
            .where(LoginAttempt.user_id == user_id)
            .subquery()
        )
        previous_success_failures = func.max(
            case(
                (attempts.c.successful.is_(True), attempts.c.cumulative_failures)
            )
        ).over(
            order_by=(attempts.c.attempted_at, attempts.c.id),
            rows=(None, -1),
        )
        rows = self._session.execute(
            select(
                attempts.c.cumulative_failures
                - func.coalesce(previous_success_failures, 0)
            )
            .where(attempts.c.successful.is_(True))
            .order_by(attempts.c.attempted_at.desc(), attempts.c.id.desc())
            .limit(100)
        )
        return [int(row[0] or 0) for row in reversed(list(rows))]
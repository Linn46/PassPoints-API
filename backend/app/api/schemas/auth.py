import re
from datetime import datetime
from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator
from app.core.config.image_parameters import is_supported_image_size

_EMAIL_PATTERN = re.compile(
    r"[A-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Z0-9!#$%&'*+/=?^_`{|}~-]+)*"
    r"@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?"
    r"(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)*\.[A-Z]{2,63}",
    re.IGNORECASE,
)

def _normalize_email(value: object) -> object:
    if isinstance(value, str):
        value = value.strip().lower()
        if len(value) > 254 or not _EMAIL_PATTERN.fullmatch(value):
            raise ValueError("A valid email address is required.")
    return value

class PointInput(BaseModel):
    model_config = ConfigDict(extra="forbid")

    x: float = Field(ge=0, allow_inf_nan=False)
    y: float = Field(ge=0, allow_inf_nan=False)

GraphicalPointInput = PointInput

class RegisterRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    username: str = Field(min_length=3, max_length=100)
    email: str | None = Field(default=None, min_length=5, max_length=254)
    password: str | None = Field(default=None, min_length=8, max_length=255)
    image_id: str = Field(min_length=1, max_length=255)
    image_width: int = Field(gt=0)
    image_height: int = Field(gt=0)
    points: list[PointInput] = Field(min_length=5, max_length=5)
    confirmation_points: list[list[PointInput]] | None = Field(
        default=None, min_length=2, max_length=2
    )
    repetition_count: int | None = Field(default=None, ge=3, le=3)
    evaluate_security: bool = False

    @field_validator("username", mode="before")
    @classmethod
    def normalize_username(cls, value: object) -> object:
        if isinstance(value, str):
            value = value.strip().lower()
            if not re.fullmatch(r"[a-z0-9_.-]{3,100}", value):
                raise ValueError("Invalid username format.")
        return value

    @field_validator("email", mode="before")
    @classmethod
    def normalize_email(cls, value: object) -> object:
        if value is None:
            return None
        return _normalize_email(value)

    @field_validator("password", mode="before")
    @classmethod
    def normalize_password(cls, value: object) -> object:
        if value is None:
            return None
        if isinstance(value, str):
            value = value.strip()
            if not value:
                raise ValueError("Password must not be blank.")
        return value

    @field_validator("image_id")
    @classmethod
    def clean_image_id(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("image_id must not be blank.")
        return value

    @model_validator(mode="after")
    def validate_selection(self) -> "RegisterRequest":
        if not is_supported_image_size(self.image_width, self.image_height):
            raise ValueError("Unsupported image dimensions.")
        if self.confirmation_points is None and self.repetition_count is None:
            raise ValueError("A confirmation is required for registration.")
        if self.repetition_count is not None and self.email is None:
            raise ValueError("Email is required for repetition-based registration.")
        if any(p.x > self.image_width or p.y > self.image_height for p in self.points):
            raise ValueError("Points must be inside the image.")
        if len({(p.x, p.y) for p in self.points}) != 5:
            raise ValueError("The five points must be unique.")
        if self.confirmation_points is not None:
            if self.repetition_count is not None:
                raise ValueError(
                    "Provide either confirmation_points or repetition_count, not both."
                )
            for confirmation in self.confirmation_points:
                if (
                    len(confirmation) != 5
                    or any(
                        point.x > self.image_width or point.y > self.image_height
                        for point in confirmation
                    )
                    or len({(point.x, point.y) for point in confirmation}) != 5
                ):
                    raise ValueError("Invalid confirmation points.")
        return self


class RegisterRepetitionRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    points: list[PointInput] = Field(min_length=5, max_length=5)

    @field_validator("points")
    @classmethod
    def unique_points(cls, points: list[PointInput]) -> list[PointInput]:
        if len({(point.x, point.y) for point in points}) != 5:
            raise ValueError("The five points must be unique.")
        return points


class LoginRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    username: str | None = Field(default=None, min_length=3, max_length=100)
    email: str | None = Field(default=None, min_length=5, max_length=254)
    password: str | None = Field(default=None, min_length=8, max_length=255)
    image_id: str = Field(min_length=1, max_length=255)
    image_width: int = Field(gt=0)
    image_height: int = Field(gt=0)
    points: list[PointInput] = Field(min_length=5, max_length=5)

    @field_validator("username", mode="before")
    @classmethod
    def normalize_username(cls, value: object) -> object:
        if value is None:
            return None
        if isinstance(value, str):
            value = value.strip().lower()
            if not re.fullmatch(r"[a-z0-9_.-]{3,100}", value):
                raise ValueError("Invalid username format.")
        return value

    @field_validator("email", mode="before")
    @classmethod
    def normalize_email(cls, value: object) -> object:
        if value is None:
            return None
        return _normalize_email(value)

    @field_validator("password", mode="before")
    @classmethod
    def normalize_password(cls, value: object) -> object:
        if value is None:
            return None
        if isinstance(value, str):
            value = value.strip()
            if not value:
                raise ValueError("Password must not be blank.")
        return value

    @field_validator("image_id")
    @classmethod
    def clean_image_id(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("image_id must not be blank.")
        return value

    @model_validator(mode="after")
    def validate_selection(self) -> "LoginRequest":
        if self.email is None and self.username is None:
            raise ValueError("Either email or username is required.")
        if not is_supported_image_size(self.image_width, self.image_height):
            raise ValueError("Unsupported image dimensions.")
        if any(p.x > self.image_width or p.y > self.image_height for p in self.points):
            raise ValueError("Points must be inside the image.")
        if len({(p.x, p.y) for p in self.points}) != 5:
            raise ValueError("The five points must be unique.")
        return self


class ChangeGraphicalPasswordRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    current_image_id: str = Field(min_length=1, max_length=255)
    current_image_width: int = Field(gt=0)
    current_image_height: int = Field(gt=0)
    current_points: list[PointInput] = Field(min_length=5, max_length=5)
    image_id: str = Field(min_length=1, max_length=255)
    image_width: int = Field(gt=0)
    image_height: int = Field(gt=0)
    points: list[PointInput] = Field(min_length=5, max_length=5)
    confirmation_points: list[list[PointInput]] = Field(
        min_length=2, max_length=2
    )
    evaluate_security: bool = False

    @model_validator(mode="after")
    def validate_selections(self) -> "ChangeGraphicalPasswordRequest":
        if not is_supported_image_size(self.current_image_width, self.current_image_height):
            raise ValueError("Unsupported current image dimensions.")
        if not is_supported_image_size(self.image_width, self.image_height):
            raise ValueError("Unsupported image dimensions.")
        for width, height, selections in (
            (self.current_image_width, self.current_image_height, [self.current_points]),
            (
                self.image_width,
                self.image_height,
                [self.points, *self.confirmation_points],
            ),
        ):
            for selection in selections:
                if (
                    len(selection) != 5
                    or any(point.x > width or point.y > height for point in selection)
                    or len({(point.x, point.y) for point in selection}) != 5
                ):
                    raise ValueError("Each graphical sequence must contain five unique points within its image.")
        return self


class GraphicalCredentialProofRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    image_id: str = Field(min_length=1, max_length=255)
    image_width: int = Field(gt=0)
    image_height: int = Field(gt=0)
    points: list[PointInput] = Field(min_length=5, max_length=5)

    @model_validator(mode="after")
    def validate_selection(self) -> "GraphicalCredentialProofRequest":
        if not is_supported_image_size(self.image_width, self.image_height):
            raise ValueError("Unsupported image dimensions.")
        if (
            any(point.x > self.image_width or point.y > self.image_height for point in self.points)
            or len({(point.x, point.y) for point in self.points}) != 5
        ):
            raise ValueError("The graphical sequence must contain five unique points within the image.")
        return self


class LoginImagesRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    email: str = Field(min_length=5, max_length=254)
    image_ids: list[str] = Field(min_length=1, max_length=100)

    @field_validator("email", mode="before")
    @classmethod
    def normalize_email(cls, value: object) -> object:
        return _normalize_email(value)

    @field_validator("image_ids")
    @classmethod
    def clean_image_ids(cls, values: list[str]) -> list[str]:
        cleaned = [value.strip() for value in values]
        if any(not value or len(value) > 255 for value in cleaned):
            raise ValueError("Image IDs must be non-blank and at most 255 characters.")
        return cleaned

class UserResponse(BaseModel):
    id: str
    username: str
    email: str | None

class AuthenticationResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    expires_in: int
    user: UserResponse


class RegistrationProgressResponse(BaseModel):
    id: str | None = None
    username: str | None = None
    email: str | None = None
    registration_id: str | None = None
    completed: bool | None = None
    attempt_correct: bool | None = None
    consecutive_successes: int | None = Field(default=None, ge=0, le=3)
    required_successes: int | None = None
    access_token: str | None = None
    expires_in: int | None = None
    user: UserResponse | None = None


class LoginImagesResponse(BaseModel):
    image_ids: list[str] = Field(min_length=3, max_length=3)


class RepetitionAttemptResponse(BaseModel):
    attempt_number: int
    is_correct: bool
    consecutive_successes: int = Field(ge=0, le=3)
    created_at: datetime


class RepetitionHistoryResponse(BaseModel):
    has_history: bool
    attempts: list[RepetitionAttemptResponse]
    total_attempts: int = Field(ge=0)
    failures: int = Field(ge=0)
    attempts_to_goal: int | None = Field(default=None, ge=1)


class SecurityStatusResponse(BaseModel):
    status: str
    evaluated_at: datetime | None = None
    analysis: dict | None = None


class AuthenticationSummaryResponse(BaseModel):
    total_attempts: int = Field(ge=0)
    successful_attempts: int = Field(ge=0)
    failed_attempts: int = Field(ge=0)
    success_rate: float = Field(ge=0, le=100)
    last_login_at: datetime | None = None


class LoginAttemptItem(BaseModel):
    attempted_at: datetime
    successful: bool
    failed_before_access: int = Field(ge=0)


class LoginHistoryResponse(BaseModel):
    items: list[LoginAttemptItem]
    page: int = Field(ge=1)
    page_size: int = Field(ge=1)
    total: int = Field(ge=0)


class AuthenticationPeriod(BaseModel):
    date: str
    successful_attempts: int = Field(ge=0)
    failed_attempts: int = Field(ge=0)


class AuthenticationTimelineResponse(BaseModel):
    days: list[AuthenticationPeriod]


class AuthenticationAccessErrorsResponse(BaseModel):
    failed_attempts_before_access: list[int]

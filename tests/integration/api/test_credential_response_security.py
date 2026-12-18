from collections.abc import Iterator
import json

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import ARRAY, create_engine, func, select
from sqlalchemy.ext.compiler import compiles
from sqlalchemy.orm import Session, sessionmaker
from sqlalchemy.pool import StaticPool

from app.api.routes.auth import get_auth_service
from app.application.auth.service import AuthService
from app.application.passpoints.method import Passpoints
from app.infrastructure.database.base import Base
from app.infrastructure.database.models.attempt import Attempt
from app.infrastructure.database.models.graphical_password import GraphicalPassword
from app.infrastructure.database.models.registration import (
    RegistrationAttempt,
    RegistrationDraft,
)
from app.infrastructure.database.models.study_session import StudySession
from app.infrastructure.database.models.user import User
from app.main import app


@compiles(ARRAY, "sqlite")
def compile_postgresql_array_for_sqlite(type_, compiler, **kwargs):
    return "JSON"


TOKEN_SECRET = "credential-response-test-secret-32-bytes"
IMAGE_ID = "image-001"
IMAGE_WIDTH = 1920
IMAGE_HEIGHT = 1080
POINTS = [
    {"x": 214, "y": 173},
    {"x": 843, "y": 921},
    {"x": 1472, "y": 284},
    {"x": 1165, "y": 735},
    {"x": 521, "y": 492},
]
RAW_COORDINATES = json.dumps(
    [[point["x"], point["y"]] for point in POINTS],
    separators=(",", ":"),
)


@pytest.fixture
def api_and_database() -> Iterator[tuple[TestClient, sessionmaker[Session]]]:
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(
        engine,
        tables=[
            User.__table__,
            GraphicalPassword.__table__,
            RegistrationDraft.__table__,
            RegistrationAttempt.__table__,
            StudySession.__table__,
            Attempt.__table__,
        ],
    )
    factory = sessionmaker(bind=engine, expire_on_commit=False)

    def provide_auth_service() -> Iterator[AuthService]:
        with factory() as session:
            yield AuthService(session, token_secret=TOKEN_SECRET)

    app.dependency_overrides[get_auth_service] = provide_auth_service
    try:
        with TestClient(app) as client:
            yield client, factory
    finally:
        app.dependency_overrides.pop(get_auth_service, None)
        engine.dispose()


def register(client: TestClient):
    return client.post(
        "/auth/register",
        json={
            "username": "security-user",
            "email": "security@example.test",
            "image_id": IMAGE_ID,
            "image_width": IMAGE_WIDTH,
            "image_height": IMAGE_HEIGHT,
            "points": POINTS,
            "confirmation_points": [POINTS, POINTS],
        },
    )


def _assert_response_omits_credential_material(response, verifier, encrypted_points):
    assert verifier not in response.text
    assert encrypted_points not in response.text
    assert RAW_COORDINATES not in response.text
    assert "password_hash" not in response.text
    assert "encrypted_points" not in response.text
    assert "verifier" not in response.text


def _database_record_counts(factory: sessionmaker[Session]) -> dict[str, int]:
    with factory() as session:
        return {
            "users": session.scalar(select(func.count()).select_from(User)),
            "credentials": session.scalar(
                select(func.count()).select_from(GraphicalPassword)
            ),
            "registration_attempts": session.scalar(
                select(func.count()).select_from(RegistrationAttempt)
            ),
            "attempts": session.scalar(select(func.count()).select_from(Attempt)),
            "registration_drafts": session.scalar(
                select(func.count()).select_from(RegistrationDraft)
            ),
            "study_sessions": session.scalar(
                select(func.count()).select_from(StudySession)
            ),
        }


def test_registration_persists_encrypted_credential_coordinates(
    api_and_database: tuple[TestClient, sessionmaker[Session]],
) -> None:
    client, factory = api_and_database
    response = register(client)

    assert response.status_code == 201
    with factory() as session:
        user = session.scalar(select(User).where(User.username == "security-user"))
        assert user is not None
        credential = session.scalar(
            select(GraphicalPassword).where(GraphicalPassword.user_id == user.id)
        )
        assert credential is not None
        assert credential.verifier.startswith("$argon2id$")
        assert credential.encrypted_points is not None
        assert RAW_COORDINATES not in credential.encrypted_points
        assert credential.encrypted_points != RAW_COORDINATES

        recovered = Passpoints.measure_repetition_deviations(
            IMAGE_ID,
            IMAGE_WIDTH,
            IMAGE_HEIGHT,
            [(point["x"], point["y"]) for point in POINTS],
            credential.verifier,
            credential.encrypted_points,
            credential.tolerance_radius,
            TOKEN_SECRET,
        )
        assert recovered is not None
        saved_points, deviations = recovered
        assert saved_points == [
            (float(point["x"]), float(point["y"])) for point in POINTS
        ]
        assert deviations == [0.0] * 5


def test_authentication_responses_omit_verifier_and_credential_coordinates(
    api_and_database: tuple[TestClient, sessionmaker[Session]],
) -> None:
    client, factory = api_and_database
    registration_response = register(client)
    assert registration_response.status_code == 201

    with factory() as session:
        user = session.scalar(select(User).where(User.username == "security-user"))
        assert user is not None
        credential = session.scalar(
            select(GraphicalPassword).where(GraphicalPassword.user_id == user.id)
        )
        assert credential is not None
        verifier = credential.verifier
        encrypted_points = credential.encrypted_points
        assert encrypted_points is not None

    _assert_response_omits_credential_material(
        registration_response, verifier, encrypted_points
    )
    login_response = client.post(
        "/auth/login",
        json={
            "email": "security@example.test",
            "image_id": IMAGE_ID,
            "image_width": IMAGE_WIDTH,
            "image_height": IMAGE_HEIGHT,
            "points": POINTS,
        },
    )

    assert login_response.status_code == 200
    _assert_response_omits_credential_material(
        login_response, verifier, encrypted_points
    )


def test_analysis_response_omits_credential_material_and_does_not_persist_records(
    api_and_database: tuple[TestClient, sessionmaker[Session]],
) -> None:
    client, factory = api_and_database
    registration_response = register(client)
    assert registration_response.status_code == 201

    with factory() as session:
        user = session.scalar(select(User).where(User.username == "security-user"))
        assert user is not None
        credential = session.scalar(
            select(GraphicalPassword).where(GraphicalPassword.user_id == user.id)
        )
        assert credential is not None
        verifier = credential.verifier
        encrypted_points = credential.encrypted_points
        assert encrypted_points is not None

    counts_before = _database_record_counts(factory)

    response = client.post(
        "/api/v1/analysis",
        json={
            "points": POINTS,
            "image_width": IMAGE_WIDTH,
            "image_height": IMAGE_HEIGHT,
        },
    )

    assert response.status_code == 200
    assert verifier not in response.text
    assert encrypted_points not in response.text
    assert response.json()["points"] == POINTS
    assert _database_record_counts(factory) == counts_before

from fastapi.testclient import TestClient

from app.main import app


def test_cors_preflight_allows_local_development_server_ports() -> None:
    with TestClient(app) as client:
        response = client.options(
            "/auth/login-images",
            headers={
                "Origin": "http://127.0.0.1:5501",
                "Access-Control-Request-Method": "POST",
                "Access-Control-Request-Headers": "content-type",
            },
        )

    assert response.status_code == 200
    assert response.headers["access-control-allow-origin"] == (
        "http://127.0.0.1:5501"
    )


def test_cors_preflight_rejects_non_local_origins() -> None:
    with TestClient(app) as client:
        response = client.options(
            "/auth/login-images",
            headers={
                "Origin": "http://localhost.example.com:5501",
                "Access-Control-Request-Method": "POST",
                "Access-Control-Request-Headers": "content-type",
            },
        )

    assert response.status_code == 400
    assert "access-control-allow-origin" not in response.headers

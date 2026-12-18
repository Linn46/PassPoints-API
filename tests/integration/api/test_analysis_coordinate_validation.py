import json

import pytest
from fastapi.testclient import TestClient

from app.main import app


client = TestClient(app)
VALID_POINTS = [
    {"x": 100, "y": 100},
    {"x": 500, "y": 100},
    {"x": 500, "y": 500},
    {"x": 100, "y": 500},
    {"x": 300, "y": 300},
]


def analysis_payload() -> dict:
    return {
        "points": [point.copy() for point in VALID_POINTS],
        "image_width": 1920,
        "image_height": 1080,
        "alpha": 0.05,
    }


@pytest.mark.parametrize(
    ("case", "coordinate"),
    [
        ("text", "not-a-number"),
        ("null", None),
        ("nan", float("nan")),
        ("infinity", float("inf")),
        ("missing", "missing"),
    ],
)
def test_analysis_rejects_invalid_coordinate_values(
    case: str, coordinate: object
) -> None:
    payload = analysis_payload()
    if coordinate == "missing":
        del payload["points"][0]["x"]
    else:
        payload["points"][0]["x"] = coordinate

    response = client.post(
        "/api/v1/analysis",
        content=json.dumps(payload, allow_nan=True),
        headers={"Content-Type": "application/json"},
    )

    assert response.status_code == 422
    body = response.json()
    assert body["error"] == "Request Validation Error"
    assert body["errors"]

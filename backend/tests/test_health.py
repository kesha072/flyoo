from fastapi.testclient import TestClient

from backend.app.main import app

client = TestClient(app)


def test_health_check():
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_chat_endpoint():
    response = client.post(
        "/chat",
        json={"message": "Find fresh vegetables"}
    )

    assert response.status_code == 200
    assert "FLYOO" in response.json()["reply"]
from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_and_summary_are_explicitly_fictional():
    assert client.get("/api/health").json()["status"] == "ok"
    response = client.get("/api/summary")
    assert response.status_code == 200
    data = response.json()
    assert data["fictional_data"] is True
    assert "Not financial advice" in data["disclaimer"]
    assert data["total_value"] == sum(row["market_value"] for row in data["holdings"])

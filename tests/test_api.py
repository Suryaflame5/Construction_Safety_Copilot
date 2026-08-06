import pytest
from fastapi.testclient import TestClient
import sys
import os

# Insert backend directory into sys.path with high precedence
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'backend')))

from main import app

@pytest.fixture
def client():
    with TestClient(app) as c:
        yield c

def test_login(client):
    response = client.post("/auth/login", data={"username": "admin", "password": "admin123"})
    assert response.status_code == 200
    assert "access_token" in response.json()

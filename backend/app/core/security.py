from __future__ import annotations

from passlib.context import CryptContext
from datetime import datetime, timedelta, timezone
import jwt
from typing import Any

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hash_password(password: str) -> str:
    return pwd_context.hash(password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)


def create_auth_token(email: str, secret: str, expires_minutes: int = 60 * 24 * 30) -> str:
    now = datetime.now(timezone.utc)
    payload: dict[str, Any] = {
        "email": email,
        "iat": int(now.timestamp()),
        "exp": int((now + timedelta(minutes=expires_minutes)).timestamp()),
    }
    return jwt.encode(payload, secret, algorithm="HS256")


def decode_auth_token(token: str, secret: str) -> dict[str, Any]:
    return jwt.decode(token, secret, algorithms=["HS256"])
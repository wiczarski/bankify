from __future__ import annotations

from typing import Any


class UserRepo:
    def __init__(self, db: Any) -> None:
        self._col = db["users"]

    async def find_by_email(self, email: str) -> dict | None:
        return await self._col.find_one({"email": email})

    async def create_user(self, doc: dict) -> None:
        await self._col.insert_one(doc)

    async def push_token(self, email: str, token: str) -> None:
        await self._col.update_one({"email": email}, {"$push": {"tokens": {"token": token}}})

    async def token_exists(self, email: str, token: str) -> bool:
        user = await self._col.find_one(
            {"email": email, "tokens.token": token},
            {"_id": 1},
        )
        return user is not None
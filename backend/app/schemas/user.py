from __future__ import annotations

from pydantic import BaseModel, Field


class UserRegisterIn(BaseModel):
    email: str
    password: str

class UserLoginIn(BaseModel):
    email: str
    password: str


class TokenIn(BaseModel):
    token: str


class TokenOut(BaseModel):
    message: str
    token: str

class MessageOut(BaseModel):
    message: str


class UserInDB(BaseModel):
    email: str
    password_hash: str
    tokens: list[dict] = Field(default_factory=list)
    genderMale: bool | None = None
    groups: list[dict] | None = None
from __future__ import annotations

from fastapi import APIRouter, HTTPException, Request, status
from app.core.config import get_settings
from app.core.security import (
    create_auth_token,
    hash_password,
    decode_auth_token,
    verify_password,
)
from app.schemas.user import TokenIn, TokenOut, UserLoginIn, UserRegisterIn
from app.repositories.user_repo import UserRepo
from app.utils.text import TEXT
from app.utils.validation import check_body_keys, check_email, check_password

router = APIRouter(tags=["users"])
# 
# TODO
@router.get("/user/info")
async def get_user_info() -> dict:
    return {}


@router.post("/user/auth")
async def auth_token_validation(request: Request, payload: TokenIn) -> None:
    settings = get_settings()
    token = payload.token.replace("Bearer ", "").strip()

    try:
        decoded = decode_auth_token(token, settings.jwt_secret)
    except Exception:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST)

    email = str(decoded.get("email", "")).strip()
    if not email:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST)

    repo = UserRepo(request.app.state.mongo_db)
    if await repo.token_exists(email=email, token=token):
        return

    raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST)


@router.post("/user/register", response_model=TokenOut, status_code=status.HTTP_201_CREATED)
async def register_user(request: Request, payload: UserRegisterIn) -> TokenOut:
    body = payload.model_dump()
    if not check_body_keys(body, allowed_keys=["password", "email"], required_keys=["password", "email"]):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=TEXT["WRONG_REQUEST"])

    email = payload.email.strip().lower()
    if not check_email(email):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=TEXT["WRONG_EMAIL"])

    repo = UserRepo(request.app.state.mongo_db)
    if await repo.find_by_email(email):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=TEXT["USER_ALREADY_EXISTS"])

    if not check_password(payload.password):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=TEXT["WRONG_PASSWORD"])

    settings = get_settings()
    token = create_auth_token(email=email, secret=settings.jwt_secret)
    doc = {
        "email": email,
        "password_hash": hash_password(payload.password),
        "tokens": [{"token": token}],
        "genderMale": None,
        "groups": [],
    }

    await repo.create_user(doc)
    return TokenOut(message=TEXT["USER_CREATED"], token=token)


@router.post("/user/login", response_model=TokenOut, status_code=status.HTTP_201_CREATED)
async def login_user(request: Request, payload: UserLoginIn) -> TokenOut:
    body = payload.model_dump()
    if not check_body_keys(body, allowed_keys=["password", "email"], required_keys=["password", "email"]):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=TEXT["WRONG_REQUEST"])

    email = payload.email.strip().lower()
    if not check_email(email):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=TEXT["WRONG_EMAIL"])

    repo = UserRepo(request.app.state.mongo_db)
    user = await repo.find_by_email(email)
    if not user:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=TEXT["WRONG_CREDENTIALS"])

    if not verify_password(payload.password, user.get("password_hash", "")):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=TEXT["WRONG_CREDENTIALS"])

    settings = get_settings()
    token = create_auth_token(email=email, secret=settings.jwt_secret)
    await repo.push_token(email=email, token=token)

    return TokenOut(message=TEXT["LOGIN_SUCCESSFUL"], token=token)
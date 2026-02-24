from __future__ import annotations

import re
from email_validator import validate_email, EmailNotValidError


_FORBIDDEN = re.compile(r"[\n;,.\ <>'\"`\[\]\{\}\\|]")
_HAS_DIGIT = re.compile(r"\d")
_HAS_LOWER = re.compile(r"[a-z]")
_HAS_UPPER = re.compile(r"[A-Z]")
_HAS_SPECIAL = re.compile(r"[-!@#$%^&*()?:_=+~]")


def check_password(password: str) -> bool:
    if not (8 <= len(password) <= 20):
        return False
    if not _HAS_DIGIT.search(password):
        return False
    if not _HAS_LOWER.search(password):
        return False
    if not _HAS_UPPER.search(password):
        return False
    if not _HAS_SPECIAL.search(password):
        return False
    if _FORBIDDEN.search(password):
        return False
    return True


def check_email(email: str) -> bool:
    try:
        validate_email(email, check_deliverability=False)
        return True
    except EmailNotValidError:
        return False


def check_body_keys(body: dict, allowed_keys: list[str], required_keys: list[str]) -> bool:
    given_keys = list(body.keys())
    every_allowed = all(k in allowed_keys for k in given_keys)
    contains_required = all(k in given_keys for k in required_keys)
    return every_allowed and contains_required
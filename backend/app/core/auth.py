from typing import Any

from fastapi import HTTPException, Request, status
from clerk_backend_api import (
    AuthenticateRequestOptions,
    authenticate_request,
)

from app.core.config import settings


def get_current_clerk_user(
    request: Request,
) -> dict[str, Any]:

    auth_state = authenticate_request(
        request,
        AuthenticateRequestOptions(
            secret_key=settings.CLERK_SECRET_KEY,
            jwt_key=settings.CLERK_JWT_KEY.replace("\\n", "\n"),
            authorized_parties=settings.clerk_authorized_parties,
            accepts_token=["session_token"],
        ),
    )

    if not auth_state.is_signed_in:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired authentication token",
            headers={"WWW-Authenticate": "Bearer"},
        )

    return auth_state.payload


def get_current_clerk_user_id(
    request: Request,
) -> str:

    user = get_current_clerk_user(request)

    return user["sub"]
from fastapi import HTTPException, Request
from starlette.concurrency import run_in_threadpool
from pymongo.errors import DuplicateKeyError

from clerk_backend_api import Clerk
from clerk_backend_api.security import authenticate_request
from clerk_backend_api.security.types import AuthenticateRequestOptions

from app.core.config import settings
from app.repositories.user_repository import UserRepository


# Reuse the Clerk client.
clerk = Clerk(
    bearer_auth=settings.CLERK_SECRET_KEY
)

auth_options = AuthenticateRequestOptions(
    secret_key=settings.CLERK_SECRET_KEY,
    jwt_key=settings.CLERK_JWT_KEY,
    authorized_parties=settings.clerk_authorized_parties(),
    accepts_token=["session_token"],
)


class UserService:

    @staticmethod
    async def get_or_create_user(request: Request):

        # 1. Verify the session token.
        auth_state = await run_in_threadpool(
            authenticate_request,
            request,
            auth_options
        )

        if not auth_state.is_signed_in:
            raise HTTPException(
                status_code=401,
                detail="Invalid or expired authentication token.",
                headers={"WWW-Authenticate": "Bearer"}
            )

        # 2. Extract the verified Clerk user ID.
        clerk_id = auth_state.payload.get("sub")

        if not clerk_id:
            raise HTTPException(
                status_code=401,
                detail="User identity not found."
            )

        # 3. Find the user in MongoDB.
        existing_user = await UserRepository.get_by_clerk_id(clerk_id)

        if existing_user:
            if not existing_user["is_active"]:
                raise HTTPException(
                    status_code=403,
                    detail="Your account is inactive."
                )

            return existing_user

        # 4. Fetch profile information from Clerk.
        try:
            clerk_user = await run_in_threadpool(
                clerk.users.get,
                user_id=clerk_id
            )

        except Exception as exc:
            raise HTTPException(
                status_code=502,
                detail="Unable to retrieve user profile from Clerk."
            ) from exc

        # 5. Extract primary email.
        email_addresses = clerk_user.email_addresses or []

        primary_email = next(
            (
                email.email_address
                for email in email_addresses
                if email.id == clerk_user.primary_email_address_id
            ),
            None
        )

        if not primary_email:
            raise HTTPException(
                status_code=400,
                detail="A primary email address is required."
            )

        username = (
            clerk_user.username
            or clerk_user.first_name
            or primary_email.split("@")[0]
        )

        # 6. Create the MongoDB profile.
        user_data = {
            "clerk_id": clerk_id,
            "email": primary_email,
            "username": username,
        }

        try:
            return await UserRepository.create(user_data)

        except DuplicateKeyError:
            # Another simultaneous request may have created it.
            existing_user = await UserRepository.get_by_clerk_id(
                clerk_id
            )

            if not existing_user:
                raise

            if not existing_user["is_active"]:
                raise HTTPException(
                    status_code=403,
                    detail="Your account is inactive."
                )

            return existing_user
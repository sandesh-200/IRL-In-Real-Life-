from fastapi import APIRouter, Request

from app.services.user_service import UserService

router = APIRouter(
    prefix="/users",
    tags=["Users"]
)


@router.get("/me")
async def get_current_user(request: Request):

    user = await UserService.get_or_create_user(request)

    return {
        "id": str(user["_id"]),
        "email": user["email"],
        "username": user["username"],
        "role": user["role"],
        "is_active": user["is_active"],
        "created_at": user["created_at"],
        "updated_at": user["updated_at"],
    }
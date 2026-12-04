from datetime import UTC, datetime
from typing import Any

from bson import ObjectId
from pymongo import ReturnDocument

from app.db.mongodb import get_database
from app.models.documents import UserDocument


class UserRepository:
    @staticmethod
    async def get_by_clerk_id(
        clerk_id: str,
    ) -> UserDocument | None:
        db = get_database()

        return await db["users"].find_one({"clerk_id": clerk_id})

    @staticmethod
    async def get_by_id(
        user_id: ObjectId,
    ) -> UserDocument | None:
        db = get_database()

        return await db["users"].find_one({"_id": user_id})

    @staticmethod
    async def create(
        user_data: dict[str, str],
    ) -> UserDocument:
        db = get_database()

        now = datetime.now(UTC)

        user: UserDocument = {
            "_id": ObjectId(),
            "clerk_id": user_data["clerk_id"],
            "email": user_data["email"],
            "username": user_data["username"],
            "role": "user",
            "is_active": True,
            "created_at": now,
            "updated_at": now,
        }

        await db["users"].insert_one(user)

        return user

    @staticmethod
    async def update_profile(
        clerk_id: str,
        update_data: dict[str, Any],
    ) -> UserDocument | None:

        db = get_database()

        allowed_fields = {"email", "username"}

        filtered_data = {
            key: value for key, value in update_data.items() if key in allowed_fields
        }

        if not filtered_data:
            return await UserRepository.get_by_clerk_id(clerk_id)

        filtered_data["updated_at"] = datetime.now(UTC)

        return await db["users"].find_one_and_update(
            {"clerk_id": clerk_id},
            {"$set": filtered_data},
            return_document=ReturnDocument.AFTER,
        )

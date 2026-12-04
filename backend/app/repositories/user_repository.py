from datetime import datetime, timezone
from bson import ObjectId
from pymongo import ReturnDocument
from app.db.mongodb import get_database
from app.models.documents import UserDocument


class UserRepository:

    @staticmethod
    async def get_by_clerk_id(clerk_id: str) -> UserDocument | None:
        db = get_database()

        return await db["users"].find_one({
            "clerk_id": clerk_id
        })

    @staticmethod
    async def get_by_id(user_id: ObjectId) -> UserDocument | None:
        db = get_database()

        return await db["users"].find_one({
            "_id": user_id
        })

    @staticmethod
    async def create(user_data: dict) -> UserDocument:
        db = get_database()

        now = datetime.now(timezone.utc)

        user = {
            "clerk_id": user_data["clerk_id"],
            "email": user_data["email"],
            "username": user_data["username"],
            "role": "user",
            "is_active": True,
            "created_at": now,
            "updated_at": now,
        }

        result = await db["users"].insert_one(user)

        user["_id"] = result.inserted_id

        return user

    @staticmethod
    async def update_profile(
        clerk_id: str,
        update_data: dict
    ) -> UserDocument | None:

        db = get_database()

        allowed_fields = {"email", "username"}

        filtered_data = {
            key: value
            for key, value in update_data.items()
            if key in allowed_fields
        }

        if not filtered_data:
            return await UserRepository.get_by_clerk_id(clerk_id)

        filtered_data["updated_at"] = datetime.now(timezone.utc)

        return await db["users"].find_one_and_update(
            {"clerk_id": clerk_id},
            {"$set": filtered_data},
            return_document=ReturnDocument.AFTER
        )
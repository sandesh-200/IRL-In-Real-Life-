
from contextlib import asynccontextmanager

from pymongo import AsyncMongoClient
from pymongo.asynchronous.database import AsyncDatabase

from app.core.config import settings


client: AsyncMongoClient | None = None
database: AsyncDatabase | None = None


async def connect_to_mongodb():
    global client, database

    client = AsyncMongoClient(
        settings.MONGODB_URI,
        serverSelectionTimeoutMS=5000,
    )

    # Verify MongoDB connectivity
    await client.admin.command("ping")

    database = client[settings.DATABASE_NAME]

    print("Connected to MongoDB Atlas successfully!")


async def close_mongodb_connection():
    global client, database

    if client:
        await client.close()

    client = None
    database = None

    print("MongoDB connection closed.")


def get_database() -> AsyncDatabase:
    if database is None:
        raise RuntimeError("MongoDB is not connected.")

    return database

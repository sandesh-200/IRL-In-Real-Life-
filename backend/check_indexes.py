
import asyncio

from app.db.mongodb import connect_to_mongodb, get_database


async def main():
    await connect_to_mongodb()

    db = get_database()
    count = await db.users.count_documents({
    "clerk_id": {"$exists": False}
})

    print(count)

    collections = await db.list_collection_names()

    for collection_name in collections:
        print(f"\n--- {collection_name} ---")

        collection = db[collection_name]

        indexes = await collection.list_indexes()

        async for index in indexes:
            print(
                f"Name: {index['name']} | "
                f"Keys: {dict(index['key'])} | "
                f"Unique: {index.get('unique', False)}"
            )


if __name__ == "__main__":
    asyncio.run(main())


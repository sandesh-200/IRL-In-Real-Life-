
from pymongo import ASCENDING, DESCENDING

from app.db.mongodb import get_database


async def create_indexes():
    db = get_database()

    # USERS
    await db.users.create_index(
        [("clerk_id", ASCENDING)],
        unique=True,
        name="unique_clerk_id",
    )

    await db.users.create_index(
        [("email", ASCENDING)],
        unique=True,
        name="uniq_users_email",
    )

    await db.users.create_index(
        [("username", ASCENDING)],
        unique=True,
        name="uniq_users_username",
    )

    # STORIES
    await db.stories.create_index(
        [("category", ASCENDING)],
        name="idx_stories_category",
    )

    await db.stories.create_index(
        [("status", ASCENDING)],
        name="idx_stories_status",
    )

    await db.stories.create_index(
        [("created_at", DESCENDING)],
        name="idx_stories_created_at",
    )

    await db.stories.create_index(
        [
            ("status", ASCENDING),
            ("published_at", DESCENDING),
            ("_id", DESCENDING),
        ],
        name="idx_stories_published_feed",
    )

    # SCENES
    await db.scenes.create_index(
        [
            ("story_id", ASCENDING),
            ("sequence_number", ASCENDING),
        ],
        unique=True,
        name="uniq_scene_sequence",
    )

    # JOBS
    await db.jobs.create_index(
        [("status", ASCENDING)],
        name="idx_jobs_status",
    )

    await db.jobs.create_index(
        [
            ("story_id", ASCENDING),
            ("created_at", DESCENDING),
        ],
        name="idx_jobs_story",
    )

    # BOOKMARKS
    await db.bookmarks.create_index(
        [
            ("user_id", ASCENDING),
            ("story_id", ASCENDING),
        ],
        unique=True,
        name="uniq_user_story_bookmark",
    )

    await db.bookmarks.create_index(
        [
            ("user_id", ASCENDING),
            ("created_at", DESCENDING),
        ],
        name="idx_bookmarks_user",
    )

    # INTERACTIONS
    await db.interactions.create_index(
        [
            ("user_id", ASCENDING),
            ("story_id", ASCENDING),
            ("interaction_type", ASCENDING),
        ],
        name="idx_interactions_user_story_type",
    )

    await db.interactions.create_index(
        [
            ("story_id", ASCENDING),
            ("created_at", DESCENDING),
        ],
        name="idx_interactions_story",
    )

    print("MongoDB indexes created successfully!")

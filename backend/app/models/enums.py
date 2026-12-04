
from enum import StrEnum


class UserRole(StrEnum):
    USER = "user"
    ADMIN = "admin"


class StorySourceType(StrEnum):
    ADMIN_SEED = "admin_seed"
    USER_SUBMISSION = "user_submission"
    AUTHOR_AUTHORIZED = "author_authorized"
    REDDIT = "reddit"


class RightsStatus(StrEnum):
    PENDING = "pending"
    APPROVED = "approved"
    REJECTED = "rejected"


class StoryStatus(StrEnum):
    DRAFT = "draft"
    PROCESSING = "processing"
    PUBLISHED = "published"
    FAILED = "failed"


class JobStatus(StrEnum):
    QUEUED = "queued"
    PROCESSING = "processing"
    COMPLETED = "completed"
    FAILED = "failed"


class JobType(StrEnum):
    STORY_PROCESSING = "story_processing"
    SCENE_GENERATION = "scene_generation"
    IMAGE_GENERATION = "image_generation"
    AUDIO_GENERATION = "audio_generation"


class GenerationStatus(StrEnum):
    PENDING = "pending"
    PROCESSING = "processing"
    COMPLETED = "completed"
    FAILED = "failed"


class InteractionType(StrEnum):
    VIEW = "view"
    LIKE = "like"
    SHARE = "share"
    LISTEN = "listen"

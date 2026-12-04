from datetime import datetime
from typing import Any, NotRequired, TypedDict

from bson import ObjectId

from app.models.enums import (
    GenerationStatus,
    InteractionType,
    JobStatus,
    JobType,
    RightsStatus,
    StorySourceType,
    StoryStatus,
)


class UserDocument(TypedDict):
    _id: ObjectId
    clerk_id: str
    email: str
    username: str
    role: str
    is_active: bool
    created_at: datetime
    updated_at: datetime


class StoryRightsDocument(TypedDict):
    adaptation_allowed: bool
    narration_allowed: bool
    image_generation_allowed: bool
    attribution_required: bool
    granted_by: str | None
    granted_at: datetime | None
    evidence_url: str | None


class StoryDocument(TypedDict):
    _id: ObjectId

    # Basic information
    title: str
    normalized_title: str
    description: str
    original_content: str
    content_hash: str

    # Source information
    source_type: StorySourceType
    source_url: str | None
    source_author: str | None
    source_platform: str | None

    # Rights and permissions
    rights_status: RightsStatus
    rights_details: StoryRightsDocument

    # Categorization
    category: str
    tags: list[str]
    cover_image: str | None

    # Ownership
    created_by: ObjectId | None
    submitted_by: ObjectId | None

    # Lifecycle
    status: StoryStatus
    view_count: int

    # Timestamps
    created_at: datetime
    updated_at: datetime
    published_at: datetime | None


class SceneDocument(TypedDict):
    _id: ObjectId
    story_id: ObjectId
    sequence_number: int
    narration_text: str
    display_text: str
    image_prompt: str
    image_url: str | None
    audio_url: str | None
    audio_duration: float
    generation_status: GenerationStatus
    created_at: datetime
    updated_at: datetime


class JobDocument(TypedDict):
    _id: ObjectId
    story_id: ObjectId
    job_type: JobType
    status: JobStatus
    progress: int
    retry_count: int
    error_message: str | None
    created_at: datetime
    started_at: datetime | None
    updated_at: datetime
    completed_at: datetime | None


class BookmarkDocument(TypedDict):
    _id: ObjectId
    user_id: ObjectId
    story_id: ObjectId
    created_at: datetime


class InteractionDocument(TypedDict):
    _id: ObjectId
    user_id: ObjectId
    story_id: ObjectId
    interaction_type: InteractionType
    metadata: NotRequired[dict[str, Any]]
    created_at: datetime

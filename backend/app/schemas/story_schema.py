from datetime import datetime
from pydantic import BaseModel,Field, HttpUrl, field_validator
from app.models.enums import StorySourceType,RightsStatus,StoryStatus


class StoryRightsSchema(BaseModel):
    adaptation_allowed: bool = False
    narration_allowed: bool = False
    image_generation_allowed: bool = False
    attribution_required: bool = True

    granted_by: str | None = None
    granted_at: datetime | None = None
    evidence_url: str | None = None


class StoryCreate(BaseModel):
    title: str = Field(min_length=3, max_length=200)
    description: str = Field(default="", max_length=500)
    original_content: str = Field(min_length=50)

    source_type: StorySourceType

    source_url: HttpUrl | None = None
    source_author: str | None = None
    source_platform: str | None = None

    rights_details: StoryRightsSchema

    category: str = Field(min_length=2, max_length=50)
    tags: list[str] = Field(default_factory=list)

    @field_validator("title", "original_content")
    @classmethod
    def strip_whitespace(cls, value: str) -> str:
        value = value.strip()

        if not value:
            raise ValueError("Field cannot be empty.")

        return value

    @field_validator("tags")
    @classmethod
    def normalize_tags(cls, tags: list[str]) -> list[str]:
        return list({
            tag.strip().lower()
            for tag in tags
            if tag.strip()
        })




class StoryResponse(BaseModel):
    id: str

    title: str
    description: str
    original_content: str

    source_type: StorySourceType
    source_url: str | None
    source_author: str | None
    source_platform: str | None

    rights_status: RightsStatus
    rights_details: StoryRightsSchema

    category: str
    tags: list[str]
    cover_image: str | None

    status: StoryStatus
    view_count: int

    created_at: datetime
    updated_at: datetime
    published_at: datetime | None
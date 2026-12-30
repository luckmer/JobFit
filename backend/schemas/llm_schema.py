from pydantic import BaseModel


class LLMCacheResponse(BaseModel):
    cache_key: str
    message: str


class insertModelSchema(BaseModel):
    id: str
    provider_id: str
    reasoning_effort: str | None = None


class ActiveModelResponse(BaseModel):
    provider_id: str
    model_id: str
    reasoning_effort: str | None = None


class ActiveModel(BaseModel):
    model: str
    reasoning_effort: str | None = None

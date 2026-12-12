from datetime import date

from pydantic import BaseModel


class StatsEventSchema(BaseModel):
    id: int
    job_id: int
    company: str
    stage: str
    event_date: date


class StatsEventResponse(BaseModel):
    events: list[StatsEventSchema]
    next_cursor: str | None = None

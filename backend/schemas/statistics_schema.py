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


class StatsOverviewResponse(BaseModel):
    resume_usage: list[StatsResumeUsage]


class StatsResumeUsage(BaseModel):
    resume_id: int
    title: str
    used: int
    interviewed: int
    offers: int

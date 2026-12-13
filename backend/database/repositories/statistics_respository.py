from typing import Annotated

from fastapi import Depends

from database import Database, get_db
from database.query import count_resume_usage, get_job_events
from schemas import StatsEventSchema, StatsResumeUsage


class StatisticsRepository:
    def __init__(self, db: Database):
        self.db = db

    def count_resume_usage(self) -> list[StatsResumeUsage]:
        rows = self.db.fetch_all(count_resume_usage)
        return [StatsResumeUsage(**row) for row in rows]

    def get_events(self, offset: int = 0, limit: int = 10) -> list[StatsEventSchema]:
        rows = self.db.fetch_all(get_job_events, (limit, offset))
        return [StatsEventSchema(**row) for row in rows]


def get_statistics_repository(
    db: Annotated[Database, Depends(get_db)],
) -> StatisticsRepository:
    return StatisticsRepository(db)

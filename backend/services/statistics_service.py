from datetime import date
from typing import Annotated, Literal

from fastapi import Depends, HTTPException, status

from database.repositories import StatisticsRepository, get_statistics_repository
from schemas import StatsEventResponse, StatsOverviewResponse
from utils import CursorPagination


class StatisticsService:
    def __init__(self, statistics_repository: StatisticsRepository):
        self.statistics_repository = statistics_repository

    def overview(self):
        resume_usage = self.statistics_repository.count_resume_usage()

        return StatsOverviewResponse(
            resume_usage=resume_usage,
        )

    def activity(
        self,
        date_from: date,
        date_to: date,
        interval: Literal["week", "month"] = "week",
    ):
        if date_from > date_to:
            raise HTTPException(
                status_code=422,
                detail="dateFrom must be before or equal to dateTo",
            )

        pass

    def events(
        self,
        cursor: str | None = None,
        limit: int = 10,
    ):
        offset = 0
        position = None

        if cursor is not None:
            try:
                decoded = CursorPagination.decode_cursor(cursor)
            except Exception:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Invalid cursor",
                )
            offset = decoded.offset
            position = decoded.position

        try:
            events = self.statistics_repository.get_events(
                position or 0,
                limit + 1,
            )

        except Exception:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to fetch events",
            )

        has_next = len(events) > limit
        next_cursor = None
        if has_next and events:
            next_cursor = CursorPagination.encode_cursor(
                offset=offset + limit,
                position=events[-1].id,
            )

        return StatsEventResponse(events=events, next_cursor=next_cursor)


def get_statistics_service(
    statistics_repository: Annotated[
        StatisticsRepository, Depends(get_statistics_repository)
    ],
):
    return StatisticsService(statistics_repository)

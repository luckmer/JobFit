from datetime import date, timedelta
from typing import Annotated, Literal

from fastapi import Depends, HTTPException, status

from database.repositories import StatisticsRepository, get_statistics_repository
from schemas import (
    StatsActivityBucket,
    StatsActivityResponse,
    StatsEventResponse,
    StatsOverviewResponse,
)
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
    ) -> StatsActivityResponse:
        if date_from > date_to:
            raise HTTPException(
                status_code=422,
                detail="dateFrom must be before or equal to dateTo",
            )

        try:
            submitted = self.statistics_repository.get_submission_dates(
                date_from, date_to
            )
        except Exception:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to fetch submission activity",
            )

        buckets = self._build_activity_buckets(
            submitted, date_from, date_to, interval
        )

        return StatsActivityResponse(
            total=len(submitted),
            peak=max((bucket.count for bucket in buckets), default=0),
            buckets=buckets,
        )

    @staticmethod
    def _bucket_start(value: date, interval: Literal["week", "month"]) -> date:
        if interval == "month":
            return value.replace(day=1)
        return value - timedelta(days=value.weekday())

    @staticmethod
    def _next_bucket(value: date, interval: Literal["week", "month"]) -> date:
        if interval == "month":
            if value.month == 12:
                return value.replace(year=value.year + 1, month=1)
            return value.replace(month=value.month + 1)
        return value + timedelta(days=7)

    @classmethod
    def _build_activity_buckets(
        cls,
        submitted: list[date],
        date_from: date,
        date_to: date,
        interval: Literal["week", "month"],
    ) -> list[StatsActivityBucket]:
        if not submitted:
            return []

        counts: dict[date, int] = {}
        for submitted_date in submitted:
            start = cls._bucket_start(submitted_date, interval)
            counts[start] = counts.get(start, 0) + 1

        cursor = cls._bucket_start(date_from, interval)
        last = cls._bucket_start(date_to, interval)
        buckets: list[StatsActivityBucket] = []

        while cursor <= last:
            if interval == "month":
                label = cursor.strftime("%b %y")
            else:
                label = f"{cursor.strftime('%b')} {cursor.day}"

            buckets.append(
                StatsActivityBucket(
                    date=cursor.isoformat(),
                    label=label,
                    count=counts.get(cursor, 0),
                )
            )
            cursor = cls._next_bucket(cursor, interval)

        return buckets

    def events(
        self,
        cursor: str | None = None,
        limit: int = 10,
    ):
        offset = 0

        if cursor is not None:
            try:
                decoded = CursorPagination.decode_cursor(cursor)
            except Exception:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Invalid cursor",
                )
            offset = decoded.offset

        try:
            events = self.statistics_repository.get_events(
                offset,
                limit + 1,
            )

        except Exception:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to fetch events",
            )

        has_next = len(events) > limit
        page = events[:limit]
        next_cursor = None
        if has_next and page:
            next_cursor = CursorPagination.encode_cursor(
                offset=offset + limit,
                position=page[-1].id,
            )

        return StatsEventResponse(events=page, next_cursor=next_cursor)


def get_statistics_service(
    statistics_repository: Annotated[
        StatisticsRepository, Depends(get_statistics_repository)
    ],
):
    return StatisticsService(statistics_repository)

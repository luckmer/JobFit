from datetime import date
from typing import Annotated, Literal

from fastapi import APIRouter, Depends, Query

from schemas import StatsActivityResponse, StatsEventResponse
from services import StatisticsService, get_statistics_service

router = APIRouter(prefix="/v1/statistics", tags=["stats"])


@router.get("/overview")
def overview(
    statistics_service: Annotated[StatisticsService, Depends(get_statistics_service)],
):
    return statistics_service.overview()


@router.get("/activity")
def activity(
    statistics_service: Annotated[StatisticsService, Depends(get_statistics_service)],
    date_from: Annotated[date, Query(alias="dateFrom")],
    date_to: Annotated[date, Query(alias="dateTo")],
    interval: Literal["week", "month"] = "week",
) -> StatsActivityResponse:
    """Submission activity"""
    return statistics_service.activity(date_from, date_to, interval)


@router.get("/events")
def events(
    statistics_service: Annotated[StatisticsService, Depends(get_statistics_service)],
    cursor: Annotated[str | None, Query()] = None,
    limit: Annotated[int, Query(ge=1, le=100)] = 10,
) -> StatsEventResponse:
    """activity stage"""
    return statistics_service.events(cursor, limit)

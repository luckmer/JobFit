from typing import Annotated

from fastapi import Depends

from database.repositories import StatisticsRepository, get_statistics_repository


class StatisticsService:
    def __init__(self, statistics_repository: StatisticsRepository):
        self.statistics_repository = statistics_repository


def get_statistics_service(
    statistics_repository: Annotated[
        StatisticsRepository, Depends(get_statistics_repository)
    ],
):
    return StatisticsService(statistics_repository)

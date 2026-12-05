from typing import Annotated

from fastapi import Depends

from database import Database, get_db


class StatisticsRepository:
    def __init__(self, db: Database):
        self.db = db


def get_statistics_repository(
    db: Annotated[Database, Depends(get_db)],
) -> StatisticsRepository:
    return StatisticsRepository(db)

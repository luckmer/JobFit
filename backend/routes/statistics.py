from typing import Annotated

from fastapi import APIRouter, Depends

router = APIRouter(prefix="v1/statistics", tags=["statistics"])
from services import StatisticsService, get_statistics_service


@router.get("")
async def init(
    statistics_service: Annotated[StatisticsService, Depends(get_statistics_service)],
):
    pass

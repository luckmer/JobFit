from .health import router as health_router
from .jobs import router as jobs_router
from .opencode import router as opencode_router
from .resume import router as resume_router
from .statistics import router as statistics_router

__all__ = [
    "health_router",
    "jobs_router",
    "resume_router",
    "opencode_router",
    "statistics_router",
]

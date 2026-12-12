from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import db
from llm import opencode
from routes import (
    health_router,
    jobs_router,
    opencode_router,
    resume_router,
    statistics_router,
)


@asynccontextmanager
async def lifespan(_: FastAPI):
    db.connect()
    opencode.start()
    try:
        yield
    finally:
        db.close()
        opencode.close()


app = FastAPI(lifespan=lifespan)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(health_router)
app.include_router(jobs_router)
app.include_router(resume_router)
app.include_router(opencode_router)
app.include_router(statistics_router)

from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.db.indexes import create_indexes
from app.db.mongodb import (
    close_mongodb_connection,
    connect_to_mongodb,
)
from app.routes.user_routes import router as user_router


@asynccontextmanager
async def lifespan(app: FastAPI):

    # Application startup
    await connect_to_mongodb()
    await create_indexes()

    yield

    # Application shutdown
    await close_mongodb_connection()


app = FastAPI(
    title="StoryPlatform API",
    description="Backend API for StoryPlatform",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(user_router, prefix="/api")


@app.get("/")
async def root():
    return {"message": "StoryPlatform API is running"}


@app.get("/health")
async def health():
    return {"status": "healthy"}

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import init_db
from routes import auth_routes
from routes import content_routes
from routes import job_routes

app = FastAPI()

# ALLOW ALL ORIGINS (temporary fix)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow ALL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_routes.router, prefix="/api/auth", tags=["auth"])
app.include_router(content_routes.router, prefix="/api", tags=["content"])
app.include_router(job_routes.router, prefix="/api", tags=["jobs"])

@app.on_event("startup")
async def startup_event():
    await init_db()

@app.get("/")
async def root():
    return {"message": "API Working"}
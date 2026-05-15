from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import auth_router, notes_router

app = FastAPI(title="Peblo Notes API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, replace with specific frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router.router)
app.include_router(notes_router.router)

@app.get("/")
def health_check():
    return {"status": "Workspace API is running"}
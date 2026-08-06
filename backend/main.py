from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base, SessionLocal
import models, auth
from routers import auth as auth_router, predictions, analytics

# Create db tables
Base.metadata.create_all(bind=engine)

# Seed admin user
def seed_admin():
    db = SessionLocal()
    admin = db.query(models.User).filter(models.User.username == "admin").first()
    if not admin:
        hashed_password = auth.get_password_hash("admin123")
        admin = models.User(username="admin", hashed_password=hashed_password)
        db.add(admin)
        db.commit()
    db.close()

seed_admin()

app = FastAPI(title="Construction Safety Copilot API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router.router)
app.include_router(predictions.router)
app.include_router(analytics.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to Construction Safety Copilot API"}

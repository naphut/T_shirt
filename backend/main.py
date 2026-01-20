from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import os
from dotenv import load_dotenv

from database import engine, get_db
from models import Base, User, Category, Product
from schemas import UserCreate, CategoryCreate, ProductCreate
from crud import create_user, create_category, create_product, get_user_by_email
from auth import get_password_hash, SECRET_KEY

# Import routers
from routers import auth, users, products, orders, categories

load_dotenv()

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Master Shirt Shop API",
    description="Backend API for Master Shirt Shop E-commerce Platform",
    version="1.0.0"
)

# CORS configuration
origins = [
    "http://localhost:5173",
    "http://localhost:3000",
    "https://your-frontend-domain.vercel.app",
    "https://your-admin-domain.vercel.app"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(users.router)
app.include_router(products.router)
app.include_router(orders.router)
app.include_router(categories.router)

@app.on_event("startup")
async def startup_event():
    """Initialize database with seed data"""
    print("FastAPI server starting up...")
    print("Database tables created successfully!")
    print("Run 'python3 seed_data.py' to populate with sample data")

@app.get("/")
def read_root():
    return {"message": "Welcome to Master Shirt Shop API", "version": "1.0.0"}

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "Master Shirt Shop API"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

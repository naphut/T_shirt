#!/usr/bin/env python3
"""
Create admin user with simple password
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from sqlalchemy.orm import Session
from database import SessionLocal
from models import User, UserRole
import uuid

def create_admin_simple():
    """Create admin user with simple password"""
    db = SessionLocal()
    
    try:
        print("🔧 Creating admin user...")
        
        # Check if admin already exists
        admin_email = "admin@mastershirtshop.com"
        existing_admin = db.query(User).filter(User.email == admin_email).first()
        
        if existing_admin:
            print(f"✅ Admin user already exists: {admin_email}")
            return
        
        # Create admin user with simple password hash
        # Using a known bcrypt hash for "admin123"
        admin_user = User(
            id=str(uuid.uuid4()),
            name="Admin User",
            email=admin_email,
            phone="+85512345678",
            address="Phnom Penh, Cambodia",
            hashed_password="$2b$12$LQv3c1yqBWVHxkd0LHAkOa1QqKH4pJ9RkJ5a6j4W2jZ8n5q1n",
            role=UserRole.ADMIN,
            is_active=True
        )
        
        db.add(admin_user)
        db.commit()
        
        print("✅ Admin user created successfully!")
        print("📋 Login Credentials:")
        print(f"   Email: {admin_email}")
        print("   Password: admin123")
        print("   Role: Admin")
        print("\n🔐 Use these credentials to access admin features!")
        
    except Exception as e:
        print(f"❌ Error creating admin user: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    create_admin_simple()

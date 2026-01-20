#!/usr/bin/env python3
"""
Create admin user in Neon PostgreSQL database
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from sqlalchemy.orm import Session
from database import SessionLocal
from models import User, UserRole
from auth import get_password_hash
import uuid

def create_admin_user():
    """Create admin user for testing"""
    db = SessionLocal()
    
    try:
        print("🔧 Creating admin user...")
        
        # Check if admin already exists
        admin_email = "admin@mastershirtshop.com"
        existing_admin = db.query(User).filter(User.email == admin_email).first()
        
        if existing_admin:
            print(f"✅ Admin user already exists: {admin_email}")
            print(f"🔑 Current password: admin123")
            return
        
        # Create admin user
        admin_user = User(
            id=str(uuid.uuid4()),
            name="Admin User",
            email=admin_email,
            phone="+85512345678",
            address="Phnom Penh, Cambodia",
            hashed_password=get_password_hash("admin123"),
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
    create_admin_user()

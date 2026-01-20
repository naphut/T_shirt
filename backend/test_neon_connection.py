#!/usr/bin/env python3
"""
Test Neon PostgreSQL connection and create tables
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from sqlalchemy import create_engine, text
from database import Base, DATABASE_URL

def test_connection():
    """Test database connection and create tables"""
    try:
        print("🔍 Testing Neon PostgreSQL connection...")
        print(f"📍 Database URL: {DATABASE_URL.split('@')[1]}@...")  # Hide credentials
        
        # Create engine
        engine = create_engine(DATABASE_URL)
        
        # Test connection
        with engine.connect() as connection:
            result = connection.execute(text("SELECT version()"))
            db_version = result.fetchone()[0]
            print(f"✅ Database connected successfully!")
            print(f"📊 PostgreSQL version: {db_version}")
        
        # Create all tables
        print("🏗️ Creating database tables...")
        Base.metadata.create_all(bind=engine)
        print("✅ Tables created successfully!")
        
        # List tables
        with engine.connect() as connection:
            result = connection.execute(text("""
                SELECT table_name 
                FROM information_schema.tables 
                WHERE table_schema = 'public'
                ORDER BY table_name
            """))
            tables = [row[0] for row in result.fetchall()]
            print(f"📋 Tables created: {', '.join(tables)}")
        
        print("\n🎉 Neon PostgreSQL is ready for production!")
        return True
        
    except Exception as e:
        print(f"❌ Connection failed: {e}")
        return False

if __name__ == "__main__":
    test_connection()

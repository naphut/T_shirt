#!/usr/bin/env python3
"""
Script to seed the database with initial data
Run this script after setting up your database: python seed_data.py
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from sqlalchemy.orm import Session
from database import engine, SessionLocal
from models import Base, User, Category, Product, UserRole
from auth import get_password_hash
import uuid

def create_database():
    """Create all database tables"""
    Base.metadata.create_all(bind=engine)
    print("Database tables created successfully!")

def seed_data():
    """Seed the database with initial data"""
    db = SessionLocal()
    
    try:
        # Create admin user
        admin_email = "admin@mastershirtshop.com"
        existing_admin = db.query(User).filter(User.email == admin_email).first()
        
        if not existing_admin:
            admin_user = User(
                id="admin-001",
                name="Admin User",
                email=admin_email,
                phone="+85512345678",
                address="Phnom Penh, Cambodia",
                hashed_password=get_password_hash("admin123"),
                role=UserRole.ADMIN,
                is_active=True
            )
            db.add(admin_user)
            print("✓ Created admin user: admin@mastershirtshop.com / admin123")
        
        # Create categories
        categories = [
            {"name": "Men", "description": "Men's clothing and accessories"},
            {"name": "Women", "description": "Women's clothing and accessories"},
            {"name": "Kids", "description": "Kids' clothing and accessories"},
            {"name": "Custom", "description": "Custom designed shirts"},
            {"name": "Bulk", "description": "Bulk orders for businesses"}
        ]
        
        for cat_data in categories:
            existing = db.query(Category).filter(Category.name == cat_data["name"]).first()
            if not existing:
                category = Category(
                    id=f"cat-{cat_data['name'].lower()}",
                    name=cat_data["name"],
                    description=cat_data["description"]
                )
                db.add(category)
                print(f"✓ Created category: {cat_data['name']}")
        
        db.commit()
        
        # Get categories for products
        men_cat = db.query(Category).filter(Category.name == "Men").first()
        women_cat = db.query(Category).filter(Category.name == "Women").first()
        custom_cat = db.query(Category).filter(Category.name == "Custom").first()
        
        # Create sample products
        products = [
            {
                "id": "prod-001",
                "name": "Classic White T-Shirt",
                "description": "Premium quality white t-shirt made from 100% cotton. Perfect for everyday wear.",
                "price": 19.99,
                "typical_price": 29.99,
                "category_id": men_cat.id if men_cat else "cat-men",
                "sub_category": "Clothing",
                "item_type": "T-Shirt",
                "image": "/images/classic-white.jpg",
                "colors": '["white", "black", "gray"]',
                "sizes": '["S", "M", "L", "XL", "XXL"]',
                "stock": 100,
                "brand": "Master Shirt",
                "rating": 4.5,
                "reviews": 128,
                "material": "100% Cotton",
                "is_best_seller": True,
                "is_active": True
            },
            {
                "id": "prod-002",
                "name": "Elegant Black Dress",
                "description": "Stylish black dress perfect for any occasion. Made with premium fabric.",
                "price": 49.99,
                "typical_price": 69.99,
                "category_id": women_cat.id if women_cat else "cat-women",
                "sub_category": "Clothing",
                "item_type": "Dress",
                "image": "/images/elegant-black.jpg",
                "colors": '["black", "navy", "burgundy"]',
                "sizes": '["XS", "S", "M", "L", "XL"]',
                "stock": 50,
                "brand": "Master Shirt",
                "rating": 4.8,
                "reviews": 89,
                "material": "Polyester Blend",
                "is_new_arrival": True,
                "is_active": True
            },
            {
                "id": "prod-003",
                "name": "Custom Design T-Shirt",
                "description": "Create your own custom design with our AI-powered design tool.",
                "price": 34.99,
                "category_id": custom_cat.id if custom_cat else "cat-custom",
                "sub_category": "Clothing",
                "item_type": "T-Shirt",
                "image": "/images/custom-design.jpg",
                "colors": '["white", "black", "gray", "navy", "red"]',
                "sizes": '["S", "M", "L", "XL", "XXL"]',
                "stock": 200,
                "brand": "Master Shirt",
                "rating": 4.7,
                "reviews": 45,
                "material": "100% Cotton",
                "is_flash_sale": True,
                "is_active": True
            },
            {
                "id": "prod-004",
                "name": "Casual Blue Jeans",
                "description": "Comfortable blue jeans with perfect fit and durability.",
                "price": 59.99,
                "typical_price": 79.99,
                "category_id": men_cat.id if men_cat else "cat-men",
                "sub_category": "Clothing",
                "item_type": "Jeans",
                "image": "/images/blue-jeans.jpg",
                "colors": '["blue", "black", "gray"]',
                "sizes": '["28", "30", "32", "34", "36", "38"]',
                "stock": 75,
                "brand": "Master Shirt",
                "rating": 4.6,
                "reviews": 203,
                "material": "Denim",
                "is_best_seller": True,
                "is_active": True
            },
            {
                "id": "prod-005",
                "name": "Summer Floral Dress",
                "description": "Beautiful floral dress perfect for summer occasions.",
                "price": 44.99,
                "category_id": women_cat.id if women_cat else "cat-women",
                "sub_category": "Clothing",
                "item_type": "Dress",
                "image": "/images/floral-dress.jpg",
                "colors": '["floral", "pink", "blue"]',
                "sizes": '["XS", "S", "M", "L", "XL"]',
                "stock": 60,
                "brand": "Master Shirt",
                "rating": 4.4,
                "reviews": 67,
                "material": "Cotton Blend",
                "is_new_arrival": True,
                "is_active": True
            }
        ]
        
        for prod_data in products:
            existing = db.query(Product).filter(Product.id == prod_data["id"]).first()
            if not existing:
                product = Product(**prod_data)
                db.add(product)
                print(f"✓ Created product: {prod_data['name']}")
        
        db.commit()
        print("\n🎉 Database seeded successfully!")
        print("\n📋 Login Credentials:")
        print("Admin Email: admin@mastershirtshop.com")
        print("Admin Password: admin123")
        
    except Exception as e:
        print(f"❌ Error seeding data: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    print("🌱 Starting database seeding...")
    create_database()
    seed_data()

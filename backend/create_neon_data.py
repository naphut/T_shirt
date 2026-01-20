#!/usr/bin/env python3
"""
Create sample data in Neon PostgreSQL database
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from sqlalchemy.orm import Session
from database import SessionLocal
from models import Category, Product
from auth import get_password_hash
import uuid

def create_production_data():
    """Create sample data for production"""
    db = SessionLocal()
    
    try:
        print("🌱 Creating production data in Neon PostgreSQL...")
        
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
                "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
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
                "image": "https://images.unsplash.com/photo-1594634313229-6e0eb7e2b6a6?auto=format&fit=crop&w=800&q=80",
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
                "image": "https://images.unsplash.com/photo-1578632292335-df3abbb0d5b6?auto=format&fit=crop&w=800&q=80",
                "colors": '["white", "black", "gray", "navy", "red"]',
                "sizes": '["S", "M", "L", "XL", "XXL"]',
                "stock": 200,
                "brand": "Master Shirt",
                "rating": 4.7,
                "reviews": 45,
                "material": "100% Cotton",
                "is_flash_sale": True,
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
        print("\n🎉 Production data created successfully in Neon PostgreSQL!")
        print("🌐 Your Master Shirt Shop is ready for production!")
        
    except Exception as e:
        print(f"❌ Error creating data: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    create_production_data()

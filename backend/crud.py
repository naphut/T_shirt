from sqlalchemy.orm import Session
from models import User, Category, Product, Order, OrderItem, UserRole, OrderStatus
from schemas import UserCreate, UserUpdate, CategoryCreate, ProductCreate, OrderCreate, CartItemCreate
from auth import get_password_hash
import uuid
from typing import List, Optional

# User CRUD
def get_user(db: Session, user_id: str):
    return db.query(User).filter(User.id == user_id).first()

def get_user_by_email(db: Session, email: str):
    return db.query(User).filter(User.email == email).first()

def get_users(db: Session, skip: int = 0, limit: int = 100):
    return db.query(User).offset(skip).limit(limit).all()

def create_user(db: Session, user: UserCreate):
    hashed_password = get_password_hash(user.password)
    db_user = User(
        id=str(uuid.uuid4()),
        name=user.name,
        email=user.email,
        phone=user.phone,
        address=user.address,
        hashed_password=hashed_password,
        role=UserRole.USER
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def update_user(db: Session, user_id: str, user_update: UserUpdate):
    db_user = db.query(User).filter(User.id == user_id).first()
    if db_user:
        update_data = user_update.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(db_user, field, value)
        db.commit()
        db.refresh(db_user)
    return db_user

# Category CRUD
def get_category(db: Session, category_id: str):
    return db.query(Category).filter(Category.id == category_id).first()

def get_categories(db: Session, skip: int = 0, limit: int = 100):
    return db.query(Category).filter(Category.is_active == True).offset(skip).limit(limit).all()

def create_category(db: Session, category: CategoryCreate):
    db_category = Category(
        id=str(uuid.uuid4()),
        name=category.name,
        description=category.description
    )
    db.add(db_category)
    db.commit()
    db.refresh(db_category)
    return db_category

# Product CRUD
def get_product(db: Session, product_id: str):
    return db.query(Product).filter(Product.id == product_id, Product.is_active == True).first()

def get_products(db: Session, skip: int = 0, limit: int = 100, category_id: Optional[str] = None):
    query = db.query(Product).filter(Product.is_active == True)
    if category_id:
        query = query.filter(Product.category_id == category_id)
    return query.offset(skip).limit(limit).all()

def create_product(db: Session, product: ProductCreate):
    db_product = Product(
        id=str(uuid.uuid4()),
        **product.dict()
    )
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product

def update_product(db: Session, product_id: str, product_update):
    db_product = db.query(Product).filter(Product.id == product_id).first()
    if db_product:
        update_data = product_update.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(db_product, field, value)
        db.commit()
        db.refresh(db_product)
    return db_product

def delete_product(db: Session, product_id: str):
    db_product = db.query(Product).filter(Product.id == product_id).first()
    if db_product:
        db_product.is_active = False
        db.commit()
    return db_product

# Order CRUD
def get_order(db: Session, order_id: str, user_id: Optional[str] = None):
    query = db.query(Order).filter(Order.id == order_id)
    if user_id:
        query = query.filter(Order.user_id == user_id)
    return query.first()

def get_orders(db: Session, skip: int = 0, limit: int = 100, user_id: Optional[str] = None):
    query = db.query(Order)
    if user_id:
        query = query.filter(Order.user_id == user_id)
    return query.offset(skip).limit(limit).all()

def create_order(db: Session, order: OrderCreate, user_id: str):
    # Calculate total
    total = 0.0
    order_items = []
    
    for item in order.items:
        product = db.query(Product).filter(Product.id == item.product_id).first()
        if not product:
            continue
        item_total = product.price * item.quantity
        total += item_total
        
        order_item = OrderItem(
            id=str(uuid.uuid4()),
            product_id=item.product_id,
            quantity=item.quantity,
            selected_color=item.selected_color,
            selected_size=item.selected_size,
            custom_prompt=item.custom_prompt,
            custom_image_url=item.custom_image_url,
            price_at_time=product.price
        )
        order_items.append(order_item)
    
    # Create order
    db_order = Order(
        id=str(uuid.uuid4()),
        user_id=user_id,
        customer_name=order.customer_name,
        total=total,
        address=order.address,
        status=OrderStatus.PENDING
    )
    db.add(db_order)
    db.flush()  # Get the order ID
    
    # Add order items
    for item in order_items:
        item.order_id = db_order.id
        db.add(item)
    
    db.commit()
    db.refresh(db_order)
    return db_order

def update_order_status(db: Session, order_id: str, status: OrderStatus):
    db_order = db.query(Order).filter(Order.id == order_id).first()
    if db_order:
        db_order.status = status
        db.commit()
        db.refresh(db_order)
    return db_order

from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime
from enum import Enum

# Enums
class UserRole(str, Enum):
    USER = "user"
    ADMIN = "admin"

class OrderStatus(str, Enum):
    PENDING = "pending"
    SHIPPING = "shipping"
    COMPLETED = "completed"
    CANCELLED = "cancelled"

# User schemas
class UserBase(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    address: Optional[str] = None

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseModel):
    name: Optional[str] = None
    phone: Optional[str] = None
    address: Optional[str] = None
    is_active: Optional[bool] = None

class UserResponse(UserBase):
    id: str
    role: UserRole
    is_active: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

# Auth schemas
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

# Category schemas
class CategoryBase(BaseModel):
    name: str
    description: Optional[str] = None

class CategoryCreate(CategoryBase):
    pass

class CategoryResponse(CategoryBase):
    id: str
    is_active: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

# Product schemas
class ProductBase(BaseModel):
    name: str
    description: Optional[str] = None
    price: float
    typical_price: Optional[float] = None
    category_id: str
    sub_category: Optional[str] = None
    item_type: Optional[str] = None
    image: Optional[str] = None
    images: Optional[str] = None
    hover_image: Optional[str] = None
    colors: Optional[str] = None
    sizes: Optional[str] = None
    stock: int = 0
    brand: Optional[str] = None
    rating: float = 0.0
    reviews: int = 0
    material: Optional[str] = None
    is_new_arrival: bool = False
    is_best_seller: bool = False
    is_flash_sale: bool = False

class ProductCreate(ProductBase):
    pass

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    typical_price: Optional[float] = None
    category_id: Optional[str] = None
    sub_category: Optional[str] = None
    item_type: Optional[str] = None
    image: Optional[str] = None
    images: Optional[str] = None
    hover_image: Optional[str] = None
    colors: Optional[str] = None
    sizes: Optional[str] = None
    stock: Optional[int] = None
    brand: Optional[str] = None
    rating: Optional[float] = None
    reviews: Optional[int] = None
    material: Optional[str] = None
    is_new_arrival: Optional[bool] = None
    is_best_seller: Optional[bool] = None
    is_flash_sale: Optional[bool] = None
    is_active: Optional[bool] = None

class ProductResponse(ProductBase):
    id: str
    is_active: bool
    created_at: datetime
    category: Optional[CategoryResponse] = None
    
    class Config:
        from_attributes = True

# Order schemas
class CartItemBase(BaseModel):
    product_id: str
    quantity: int
    selected_color: Optional[str] = None
    selected_size: Optional[str] = None
    custom_prompt: Optional[str] = None
    custom_image_url: Optional[str] = None

class CartItemCreate(CartItemBase):
    pass

class CartItemResponse(CartItemBase):
    id: str
    price_at_time: float
    product: Optional[ProductResponse] = None
    
    class Config:
        from_attributes = True

class OrderBase(BaseModel):
    customer_name: str
    address: str

class OrderCreate(OrderBase):
    items: List[CartItemCreate]

class OrderUpdate(BaseModel):
    status: Optional[OrderStatus] = None

class OrderResponse(OrderBase):
    id: str
    user_id: str
    total: float
    status: OrderStatus
    created_at: datetime
    items: List[CartItemResponse] = []
    
    class Config:
        from_attributes = True

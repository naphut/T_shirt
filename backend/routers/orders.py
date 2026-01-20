from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from database import get_db
from schemas import OrderResponse, OrderCreate, OrderUpdate, OrderStatus
from crud import get_orders, get_order, create_order, update_order_status
from auth import get_current_active_user, get_current_admin_user
from models import User

router = APIRouter(prefix="/orders", tags=["orders"])

@router.post("/", response_model=OrderResponse)
def create_new_order(
    order: OrderCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    return create_order(db=db, order=order, user_id=current_user.id)

@router.get("/", response_model=List[OrderResponse])
def list_orders(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    if current_user.role == "admin":
        orders = get_orders(db, skip=skip, limit=limit)
    else:
        orders = get_orders(db, skip=skip, limit=limit, user_id=current_user.id)
    return orders

@router.get("/{order_id}", response_model=OrderResponse)
def get_order_by_id(
    order_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    if current_user.role == "admin":
        db_order = get_order(db, order_id=order_id)
    else:
        db_order = get_order(db, order_id=order_id, user_id=current_user.id)
    
    if db_order is None:
        raise HTTPException(status_code=404, detail="Order not found")
    return db_order

@router.put("/{order_id}/status", response_model=OrderResponse)
def update_order_status_endpoint(
    order_id: str,
    order_update: OrderUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    db_order = update_order_status(db, order_id=order_id, status=order_update.status)
    if db_order is None:
        raise HTTPException(status_code=404, detail="Order not found")
    return db_order

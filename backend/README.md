# Master Shirt Shop - FastAPI Backend

Backend API for Master Shirt Shop E-commerce Platform built with FastAPI, SQLAlchemy, and MySQL.

## 🚀 Features

- **Authentication**: JWT-based authentication with role-based access control
- **User Management**: User registration, login, profile management
- **Product Management**: CRUD operations for products with categories
- **Order Management**: Create and manage orders with status tracking
- **Admin Panel**: Admin-only endpoints for managing users, products, and orders
- **Database**: MySQL with SQLAlchemy ORM
- **Security**: Password hashing with bcrypt, CORS enabled
- **API Documentation**: Auto-generated OpenAPI/Swagger docs

## 📋 Requirements

- Python 3.8+
- MySQL 5.7+ or 8.0+
- pip

## 🛠️ Installation

1. **Clone and navigate to backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
pip install -r requirements.txt
```

3. **Set up MySQL database:**
```sql
CREATE DATABASE master_shirt_shop;
```

4. **Configure environment variables:**
```bash
cp .env.example .env
# Edit .env with your database credentials
```

5. **Run database seeding:**
```bash
python seed_data.py
```

## 🔧 Configuration

Edit `.env` file with your settings:

```env
DATABASE_URL=mysql+pymysql://username:password@localhost/master_shirt_shop
SECRET_KEY=your-super-secret-key-change-this-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
CORS_ORIGINS=["http://localhost:5173", "https://your-frontend-domain.vercel.app"]
```

## 🚀 Running the Server

**Development:**
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Production:**
```bash
uvicorn main:app --host 0.0.0.0 --port 8000
```

## 📚 API Documentation

Once the server is running, visit:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication:

1. **Register**: `POST /auth/register`
2. **Login**: `POST /auth/login` (returns access token)
3. **Include token** in Authorization header: `Bearer <token>`

## 👥 Default Admin Account

After running `seed_data.py`:

- **Email**: admin@mastershirtshop.com
- **Password**: admin123

## 📊 API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - User login

### Users
- `GET /users/` - List all users (admin only)
- `GET /users/me` - Get current user info
- `PUT /users/{user_id}` - Update user (admin only)

### Categories
- `GET /categories/` - List categories
- `POST /categories/` - Create category (admin only)

### Products
- `GET /products/` - List products
- `GET /products/{product_id}` - Get product details
- `POST /products/` - Create product (admin only)
- `PUT /products/{product_id}` - Update product (admin only)
- `DELETE /products/{product_id}` - Delete product (admin only)

### Orders
- `POST /orders/` - Create order
- `GET /orders/` - List orders (user: own orders, admin: all orders)
- `GET /orders/{order_id}` - Get order details
- `PUT /orders/{order_id}/status` - Update order status (admin only)

## 🗂️ Project Structure

```
backend/
├── main.py              # FastAPI application entry point
├── database.py          # Database configuration
├── models.py            # SQLAlchemy models
├── schemas.py           # Pydantic schemas
├── crud.py              # Database operations
├── auth.py              # Authentication utilities
├── seed_data.py         # Database seeding script
├── routers/             # API route handlers
│   ├── __init__.py
│   ├── auth.py
│   ├── users.py
│   ├── products.py
│   ├── orders.py
│   └── categories.py
├── requirements.txt     # Python dependencies
├── .env                # Environment variables
└── README.md           # This file
```

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Role-based access control (user/admin)
- CORS configuration
- Input validation with Pydantic
- SQL injection prevention with SQLAlchemy

## 🚀 Deployment

### Environment Variables for Production

```env
DATABASE_URL=mysql+pymysql://user:password@your-host/master_shirt_shop
SECRET_KEY=your-production-secret-key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
CORS_ORIGINS=["https://your-frontend-domain.vercel.app"]
```

### Render.com Deployment

1. Connect your GitHub repository
2. Set environment variables in Render dashboard
3. Deploy automatically on push to main branch

## 🐛 Troubleshooting

**Database Connection Error:**
- Check MySQL service is running
- Verify database credentials in `.env`
- Ensure database exists

**Import Errors:**
- Run `pip install -r requirements.txt`
- Check Python version compatibility

**CORS Issues:**
- Add your frontend domain to `CORS_ORIGINS` in `.env`

## 📝 License

This project is part of Master Shirt Shop E-commerce Platform.

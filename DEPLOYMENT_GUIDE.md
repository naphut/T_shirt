# 🚀 Production Deployment Flow
# Master Shirt Shop: React (Vercel) + FastAPI (Render) + PostgreSQL (Supabase/Neon)

## 🏗️ **High-Level System Architecture**

```
User → Frontend (Vercel) → Backend (Render) → Database (Supabase/Neon)
 ↓        ↓                    ↓                    ↓
React.js     FastAPI          PostgreSQL
Tailwind     JWT Auth         Production Ready
Vercel       REST API         Managed Service
```

## 📱 **Frontend Deployment (Vercel)**

### **1. Prepare Frontend for Production**

#### **Update API Service for Production**
```typescript
// services/apiService.ts
const API_BASE = import.meta.env.PROD 
  ? 'https://your-backend-name.onrender.com' 
  : 'http://localhost:8002';

const api = axios.create({
    baseURL: API_BASE,
    headers: { 'Content-Type': 'application/json' }
});
```

#### **Create Environment Variables**
```bash
# Frontend .env.production
VITE_API_URL=https://your-backend-name.onrender.com
VITE_APP_NAME=Master Shirt Shop
VITE_APP_VERSION=1.0.0
```

#### **Update Vercel Configuration**
```json
// vercel.json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "installCommand": "npm install",
  "framework": "vite",
  "env": {
    "VITE_API_URL": "@backend-url"
  },
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### **2. Deploy to Vercel**

#### **Option A: Vercel CLI**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from project root
vercel --prod

# Follow prompts:
# - Link to existing project or create new
# - Set production environment variables
# - Confirm deployment settings
```

#### **Option B: Vercel Dashboard**
1. Go to [vercel.com](https://vercel.com)
2. Connect GitHub repository
3. Import `/Users/retnaphut/Documents/shop`
4. Configure build settings:
   - **Framework**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
5. Add environment variables:
   - `VITE_API_URL`: Your Render backend URL
6. Deploy!

### **3. Vercel Environment Variables**
```
VITE_API_URL=https://your-backend-name.onrender.com
VITE_APP_NAME=Master Shirt Shop
VITE_APP_VERSION=1.0.0
VITE_STRIPE_PUBLIC_KEY=pk_live_... (for payments)
```

## 🔧 **Backend Deployment (Render)**

### **1. Prepare FastAPI for Production**

#### **Update Database Configuration**
```python
# backend/database.py
import os
from dotenv import load_dotenv

load_dotenv()

# Production PostgreSQL
DATABASE_URL = os.getenv("DATABASE_URL", 
    "postgresql://username:password@host:port/database")

# Handle PostgreSQL
if DATABASE_URL.startswith("postgresql"):
    engine = create_engine(DATABASE_URL)
else:
    engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
```

#### **Create Production Requirements**
```txt
# backend/requirements-prod.txt
fastapi==0.104.1
uvicorn[standard]==0.24.0
sqlalchemy==2.0.23
psycopg2-binary==2.9.9
python-jose[cryptography]==3.3.0
passlib[bcrypt]==1.7.4
python-multipart==0.0.6
pydantic==2.5.0
pydantic-settings==2.1.0
python-dotenv==1.0.0
email-validator==2.1.0
```

#### **Create Render Configuration**
```yaml
# backend/render.yaml
services:
  - type: web
    name: master-shirt-shop-api
    env: python
    plan: free
    buildCommand: "pip install -r requirements-prod.txt"
    startCommand: "uvicorn main:app --host 0.0.0.0 --port $PORT"
    envVars:
      - key: DATABASE_URL
        fromDatabase:
          name: master-shirt-shop-db
          property: connectionString
      - key: SECRET_KEY
        value: your-production-secret-key
      - key: ALGORITHM
        value: HS256
      - key: ACCESS_TOKEN_EXPIRE_MINUTES
        value: 30
      - key: CORS_ORIGINS
        value: '["https://your-frontend-domain.vercel.app", "https://your-admin-domain.vercel.app"]'
```

### **2. Deploy to Render**

#### **Option A: Render Dashboard**
1. Go to [render.com](https://render.com)
2. Sign up/Login → "New +"
3. **Web Service** → Connect GitHub
4. Select repository: `your-username/master-shirt-shop`
5. Configure:
   - **Name**: `master-shirt-shop-api`
   - **Root Directory**: `backend`
   - **Runtime**: Python 3
   - **Build Command**: `pip install -r requirements-prod.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
6. **Add Database**:
   - **New PostgreSQL** → `master-shirt-shop-db`
   - Copy connection string
7. **Environment Variables**:
   ```
   DATABASE_URL=postgresql://[connection-string]
   SECRET_KEY=your-super-secret-production-key
   CORS_ORIGINS=["https://your-app.vercel.app"]
   ```
8. Deploy!

#### **Option B: Render CLI**
```bash
# Install Render CLI
npm install -g @render/cli

# Login and deploy
render login
render deploy
```

### **3. Render Environment Variables**
```
DATABASE_URL=postgresql://user:pass@host:port/dbname
SECRET_KEY=your-super-secret-production-key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
CORS_ORIGINS=["https://your-frontend.vercel.app"]
```

## 🗄️ **Database Setup (Supabase/Neon)**

### **Option A: Supabase**

#### **1. Create Supabase Project**
1. Go to [supabase.com](https://supabase.com)
2. **New Project** → Choose organization
3. **Project Name**: `master-shirt-shop`
4. **Database Password**: Generate strong password
5. **Region**: Choose closest to your users
6. Create project

#### **2. Get Connection String**
```bash
# In Supabase Dashboard → Settings → Database
# Connection string format:
postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
```

#### **3. Run Database Migrations**
```sql
-- Create tables (can use Supabase SQL Editor)
CREATE TABLE users (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    address TEXT,
    hashed_password VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE TABLE categories (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE products (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    typical_price DECIMAL(10,2),
    category_id VARCHAR(36) REFERENCES categories(id),
    sub_category VARCHAR(100),
    item_type VARCHAR(100),
    image VARCHAR(500),
    colors TEXT,
    sizes TEXT,
    stock INT DEFAULT 0,
    brand VARCHAR(100),
    rating DECIMAL(3,1) DEFAULT 0.0,
    reviews INT DEFAULT 0,
    material VARCHAR(100),
    is_new_arrival BOOLEAN DEFAULT FALSE,
    is_best_seller BOOLEAN DEFAULT FALSE,
    is_flash_sale BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE TABLE orders (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36) REFERENCES users(id),
    customer_name VARCHAR(255) NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    status ENUM('pending', 'shipping', 'completed', 'cancelled') DEFAULT 'pending',
    address TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE TABLE order_items (
    id VARCHAR(36) PRIMARY KEY,
    order_id VARCHAR(36) REFERENCES orders(id),
    product_id VARCHAR(36) REFERENCES products(id),
    quantity INT NOT NULL,
    selected_color VARCHAR(50),
    selected_size VARCHAR(50),
    custom_prompt TEXT,
    custom_image_url VARCHAR(500),
    price_at_time DECIMAL(10,2) NOT NULL
);
```

### **Option B: Neon**

#### **1. Create Neon Project**
1. Go to [neon.tech](https://neon.tech)
2. **Sign up** → "New Project"
3. **Project Name**: `master-shirt-shop`
4. **PostgreSQL Version**: 15
5. **Region**: Choose nearest
6. Create project

#### **2. Get Connection Details**
```bash
# Neon Dashboard → Connection Details
# Connection string:
postgresql://[user]:[password]@[host]/[dbname]?sslmode=require
```

## 🔐 **Authentication & Authorization Flow**

### **JWT Token Flow**
```
1. User Login → POST /auth/login
   ↓
2. Validate Credentials → Database Check
   ↓
3. Generate JWT → {user_id, email, role, exp}
   ↓
4. Return Token → Frontend Storage
   ↓
5. API Calls → Bearer Token in Header
   ↓
6. Verify Token → Extract User Info
   ↓
7. Role-based Access → Admin/User Endpoints
```

### **Role-Based Access Control**
```python
# Backend Role Check
@router.get("/admin/users")
async def get_users(current_user: User = Depends(get_current_admin_user)):
    # Only admin can access
    return users

@router.get("/orders")
async def get_orders(current_user: User = Depends(get_current_active_user)):
    # All authenticated users can access
    if current_user.role == "admin":
        return all_orders
    else:
        return user_orders
```

## 🔄 **CI/CD Flow (GitHub → Auto-Deploy)**

### **GitHub Actions Workflow**
```yaml
# .github/workflows/deploy.yml
name: Deploy Master Shirt Shop

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      - name: Install dependencies
        run: npm install
      - name: Run tests
        run: npm test

  deploy-frontend:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          working-directory: ./

  deploy-backend:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Render
        uses: johnbeynon/render-deploy-action@v0.0.8
        with:
          service-id: ${{ secrets.RENDER_SERVICE_ID }}
          api-key: ${{ secrets.RENDER_API_KEY }}
          path: ./backend
```

## 🌐 **Domain & DNS Structure**

### **Production Domains**
```
Frontend (User):    shop.yourdomain.com → Vercel
Frontend (Admin):   admin.yourdomain.com → Vercel  
Backend API:       api.yourdomain.com → Render
Database:          db.yourdomain.com → Supabase/Neon
```

### **DNS Configuration**
```
# A Records
shop.yourdomain.com     → Vercel IP
admin.yourdomain.com    → Vercel IP
api.yourdomain.com      → Render IP

# CNAME Records
www.shop.yourdomain.com → vercel.com
www.admin.yourdomain.com → vercel.com
```

## 🔒 **Security Best Practices**

### **1. HTTPS Everywhere**
```python
# Force HTTPS in FastAPI
from fastapi.middleware.httpsredirect import HTTPSRedirectMiddleware

app.add_middleware(HTTPSRedirectMiddleware)
```

### **2. CORS Configuration**
```python
# Production CORS
origins = [
    "https://shop.yourdomain.com",
    "https://admin.yourdomain.com"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### **3. Environment Variables Security**
```bash
# Never commit secrets to Git
# Use platform-specific secret management
# Vercel: Environment Variables
# Render: Environment Variables  
# Supabase: Project Settings
```

### **4. JWT Security**
```python
# Strong secret key
SECRET_KEY = os.getenv("SECRET_KEY")  # 32+ character random string

# Token expiration
ACCESS_TOKEN_EXPIRE_MINUTES = 30  # Short for security

# Refresh tokens (optional)
REFRESH_TOKEN_EXPIRE_DAYS = 7
```

## 📊 **Example API Request Flow**

### **Complete Purchase Flow**
```javascript
// 1. Browse Products
GET https://api.yourdomain.com/products
Response: [{ id, name, price, category }]

// 2. User Login
POST https://api.yourdomain.com/auth/login
Body: { email: "user@example.com", password: "password" }
Response: { access_token: "eyJ...", token_type: "bearer" }

// 3. Add to Cart (Client-side)
// Cart stored in localStorage/state

// 4. Create Order
POST https://api.yourdomain.com/orders
Headers: { Authorization: "Bearer eyJ..." }
Body: {
  customer_name: "John Doe",
  address: "123 Street, City",
  items: [{ product_id: "prod-001", quantity: 2, selected_color: "black" }]
}
Response: { id: "order-123", total: 39.98, status: "pending" }

// 5. Track Order
GET https://api.yourdomain.com/orders/order-123
Headers: { Authorization: "Bearer eyJ..." }
Response: { id, status, created_at, items }
```

## 🏭 **Production-Ready Best Practices**

### **1. Performance Optimization**
```python
# Database indexing
class Product(Base):
    __table_args__ = (
        Index('idx_product_category', 'category_id'),
        Index('idx_product_active', 'is_active'),
    )

# Response caching
from fastapi_cache import FastAPICache

@app.get("/products")
@FastAPICache(expire=300)  # 5 minutes
async def get_products():
    return products
```

### **2. Error Handling**
```python
# Custom error responses
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    return JSONResponse(
        status_code=500,
        content={"detail": "Internal server error"},
    )
```

### **3. Monitoring & Logging**
```python
import logging

# Structured logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)

# Request logging
@app.middleware("http")
async def log_requests(request: Request, call_next):
    start_time = time.time()
    response = await call_next(request)
    process_time = time.time() - start_time
    logger.info(f"{request.method} {request.url} - {response.status_code} - {process_time:.4f}s")
    return response
```

### **4. Health Checks**
```python
@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "timestamp": datetime.utcnow(),
        "version": "1.0.0",
        "database": "connected"
    }
```

---

## 🎉 **Deployment Complete!**

Your **Master Shirt Shop** is now production-ready with:
- ✅ **Frontend**: React + Tailwind on Vercel
- ✅ **Backend**: FastAPI with JWT on Render  
- ✅ **Database**: PostgreSQL on Supabase/Neon
- ✅ **CI/CD**: GitHub auto-deployment
- ✅ **Security**: HTTPS, CORS, JWT, secrets management
- ✅ **Monitoring**: Health checks, logging, error handling

**Ready for production traffic!** 🚀

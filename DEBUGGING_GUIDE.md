# 🔧 Frontend-Backend Connection Debugging Guide

## ✅ Current Status

### **Backend (FastAPI)**
- **Status**: ✅ Running on http://localhost:8002
- **Database**: SQLite with sample data
- **API Endpoints**: Working
- **CORS**: Configured for frontend

### **Frontend (React + Vite)**
- **Status**: ✅ Running on http://localhost:3000
- **API Service**: ✅ Updated to connect to FastAPI
- **Axios**: ✅ Installed

## 🧪 Testing the Connection

### **Option 1: Browser Test**
1. Open `test-connection.html` in your browser
2. Click the test buttons to verify API endpoints

### **Option 2: API Documentation**
1. Visit http://localhost:8002/docs
2. Test endpoints directly in Swagger UI

### **Option 3: Command Line Test**
```bash
cd /Users/retnaphut/Documents/shop
node test-api.js
```

## 🔍 Common Issues & Solutions

### **1. CORS Errors**
**Problem**: "Access-Control-Allow-Origin" error
**Solution**: Backend CORS is configured for http://localhost:3000

### **2. Connection Refused**
**Problem**: "localhost refused to connect"
**Solution**: Make sure both servers are running:
```bash
# Backend (Terminal 1)
cd backend && python3 -m uvicorn main:app --reload --host 0.0.0.0 --port 8002

# Frontend (Terminal 2)
npm run dev
```

### **3. API Endpoint Not Found**
**Problem**: 404 errors
**Solution**: Check the correct endpoint paths in `/services/apiService.ts`

## 📊 Available API Endpoints

### **Authentication**
- `POST /auth/register` - Register new user
- `POST /auth/login` - User login
- `GET /users/me` - Get current user info

### **Products**
- `GET /products` - List all products
- `GET /products/{id}` - Get product details
- `POST /products` - Create product (admin)
- `PUT /products/{id}` - Update product (admin)
- `DELETE /products/{id}` - Delete product (admin)

### **Categories**
- `GET /categories` - List all categories
- `POST /categories` - Create category (admin)

### **Orders**
- `GET /orders` - List orders (user: own, admin: all)
- `POST /orders` - Create order
- `PUT /orders/{id}/status` - Update order status (admin)

### **Users (Admin)**
- `GET /users` - List all users (admin)
- `PUT /users/{id}` - Update user (admin)

## 🎯 Sample Data Created

### **Categories**
- Men, Women, Kids, Custom, Bulk

### **Products**
1. Classic White T-Shirt ($19.99)
2. Elegant Black Dress ($49.99)
3. Custom Design T-Shirt ($34.99)

## 🚀 Next Steps

### **For Frontend Development**
1. Update your React components to use the new API endpoints
2. Test authentication flow
3. Implement product listing and detail pages
4. Add shopping cart functionality

### **For Production Deployment**
1. Switch from SQLite to MySQL/PostgreSQL
2. Update environment variables
3. Configure proper CORS origins
4. Set up JWT secret keys

## 🔐 Authentication Flow

### **Registration**
```javascript
const userData = {
  name: "John Doe",
  email: "john@example.com",
  password: "password123",
  phone: "+85512345678",
  address: "Phnom Penh"
};

const response = await apiService.register(userData);
localStorage.setItem('ms-token', response.data.access_token);
```

### **Login**
```javascript
const credentials = {
  email: "john@example.com",
  password: "password123"
};

const response = await apiService.login(credentials);
localStorage.setItem('ms-token', response.data.access_token);
```

## 📱 Testing in Browser

1. **Frontend**: http://localhost:3000
2. **Backend API**: http://localhost:8002
3. **API Documentation**: http://localhost:8002/docs
4. **Connection Test**: Open `test-connection.html`

## 🛠️ Development Commands

```bash
# Start Backend
cd backend
python3 -m uvicorn main:app --reload --host 0.0.0.0 --port 8002

# Start Frontend
npm run dev

# Create Sample Data
cd backend
python3 create_simple_data.py

# Test API Connection
node test-api.js
```

## ✅ Success Indicators

- Backend health check returns `{"status": "healthy"}`
- Products endpoint returns 3 sample products
- Categories endpoint returns 5 categories
- Frontend can make successful API calls to backend
- No CORS errors in browser console

---

**🎉 Your FastAPI Backend and React Frontend are now connected and working!**

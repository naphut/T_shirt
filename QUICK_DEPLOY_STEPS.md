# 🚀 Quick Deployment Steps

## 📋 **Pre-Deployment Checklist**

### **1. Repository Setup**
- [ ] Push all code to GitHub
- [ ] Ensure `.gitignore` excludes secrets
- [ ] Update production environment variables

### **2. Database Setup**
- [ ] Create Supabase or Neon account
- [ ] Create PostgreSQL database
- [ ] Run migrations.sql
- [ ] Get connection string

### **3. Backend Setup**
- [ ] Update `backend/.env` with database URL
- [ ] Test locally with PostgreSQL
- [ ] Push to GitHub

### **4. Frontend Setup**
- [ ] Update API URL for production
- [ ] Test build locally: `npm run build`
- [ ] Push to GitHub

---

## 🌐 **Deployment URLs**

### **Vercel (Frontend)**
1. Go to [vercel.com](https://vercel.com)
2. **Import Project** → Connect GitHub
3. Select repository: `master-shirt-shop`
4. Configure:
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Add Environment Variables:
   ```
   VITE_API_URL=https://your-backend.onrender.com
   ```
6. Deploy!

### **Render (Backend)**
1. Go to [render.com](https://render.com)
2. **New +** → Web Service
3. Connect GitHub repository
4. Configure:
   - Name: `master-shirt-shop-api`
   - Root Directory: `backend`
   - Runtime: Python 3
   - Build Command: `pip install -r requirements-prod.txt`
   - Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Add PostgreSQL Database:
   - Name: `master-shirt-shop-db`
   - Version: PostgreSQL 15
6. Environment Variables:
   ```
   DATABASE_URL=postgresql://[connection-string]
   SECRET_KEY=[generate-strong-key]
   CORS_ORIGINS=["https://your-app.vercel.app"]
   ```
7. Deploy!

---

## 🔧 **Environment Variables Setup**

### **Frontend (Vercel)**
```
VITE_API_URL=https://your-backend-name.onrender.com
VITE_APP_NAME=Master Shirt Shop
VITE_APP_VERSION=1.0.0
```

### **Backend (Render)**
```
DATABASE_URL=postgresql://user:pass@host:port/dbname
SECRET_KEY=your-32-character-secret-key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
CORS_ORIGINS=["https://your-app.vercel.app"]
```

---

## 🧪 **Post-Deployment Testing**

### **1. API Health Check**
```bash
curl https://your-backend.onrender.com/health
# Expected: {"status": "healthy", "service": "Master Shirt Shop API"}
```

### **2. Frontend Load Test**
- Open https://your-app.vercel.app
- Check browser console for errors
- Test product loading

### **3. API Integration Test**
- Test user registration
- Test login flow
- Test product browsing

---

## 📊 **Monitoring**

### **Vercel Dashboard**
- Functions usage
- Build logs
- Domain settings

### **Render Dashboard**
- Service health
- Database metrics
- Error logs

### **Database Dashboard**
- Connection pools
- Query performance
- Storage usage

---

## 🔄 **CI/CD Automation**

Once GitHub Actions are configured:
- Push to `main` → Auto-deploy to both Vercel & Render
- Pull requests → Test only, no deployment
- Rollback available via previous deployments

---

## 🎉 **Success Indicators**

✅ Frontend loads at custom domain  
✅ API responds at custom domain  
✅ Database connectivity working  
✅ User registration/login working  
✅ Product browsing functional  
✅ CORS properly configured  
✅ HTTPS enabled everywhere  
✅ CI/CD pipeline active  

**Your Master Shirt Shop is LIVE!** 🚀

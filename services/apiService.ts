
import axios from 'axios';

const API_BASE = 'http://localhost:8002';

// Fix: Ensure baseURL is set to the FastAPI backend
const api = axios.create({
    baseURL: API_BASE,
    headers: { 'Content-Type': 'application/json' }
});

// Axios Interceptor for JWT injection
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('ms-token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const apiService = {
    // --- Auth Endpoints ---
    login: (credentials: any) => api.post(`/auth/login`, credentials),
    register: (data: any) => api.post(`/auth/register`, data),
    getMe: () => api.get(`/users/me`),
    
    // --- Public Content ---
    getProducts: () => api.get(`/products`),
    getCategories: () => api.get(`/categories`),
    
    // --- User Features ---
    getProfile: () => api.get(`/users/me`),
    updateProfile: (data: any) => api.put(`/users/me`, data),
    getUserOrders: () => api.get(`/orders`),
    placeOrder: (orderData: any) => api.post(`/orders`, orderData),
    
    // --- Admin Features ---
    getAdminStats: () => api.get(`/health`),
    getAdminOrders: () => api.get(`/orders`),
    updateOrderStatus: (id: string, status: string) => api.put(`/orders/${id}/status`, { status }),
    getAdminProducts: () => api.get(`/products`),
    createProduct: (data: any) => api.post(`/products`, data),
    updateProduct: (id: string, data: any) => api.put(`/products/${id}`, data),
    deleteProduct: (id: string) => api.delete(`/products/${id}`),
    getAdminUsers: () => api.get(`/users`),
    updateUserStatus: (id: string, status: boolean) => api.put(`/users/${id}`, { is_active: status }),
};

export default apiService;

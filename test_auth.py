#!/usr/bin/env python3
"""
Test authentication endpoints
"""

import requests
import json

API_BASE = "http://localhost:8002"

def test_authentication():
    """Test login and registration endpoints"""
    print("🔍 Testing Authentication Endpoints...")
    
    # Test login with correct credentials
    print("\n1️⃣ Testing Admin Login...")
    login_data = {
        "email": "admin@mastershirtshop.com",
        "password": "admin123"
    }
    
    try:
        response = requests.post(f"{API_BASE}/auth/login", json=login_data)
        if response.status_code == 200:
            token_data = response.json()
            print("✅ Admin Login Successful!")
            print(f"🔑 Access Token: {token_data['access_token'][:50]}...")
            
            # Test protected endpoint with token
            print("\n2️⃣ Testing Protected Endpoint...")
            headers = {"Authorization": f"Bearer {token_data['access_token']}"}
            
            # Test getting current user
            user_response = requests.get(f"{API_BASE}/users/me", headers=headers)
            if user_response.status_code == 200:
                user_data = user_response.json()
                print("✅ Protected Endpoint Working!")
                print(f"👤 Current User: {user_data['name']} ({user_data['role']})")
            else:
                print(f"❌ Protected Endpoint Failed: {user_response.status_code}")
        else:
            print(f"❌ Login Failed: {response.status_code}")
            print(f"📄 Response: {response.text}")
            
    except Exception as e:
        print(f"❌ Authentication Test Error: {e}")
    
    # Test registration
    print("\n3️⃣ Testing User Registration...")
    register_data = {
        "name": "Test User",
        "email": "test@example.com",
        "password": "test123",
        "phone": "+85512345678",
        "address": "Test Address"
    }
    
    try:
        response = requests.post(f"{API_BASE}/auth/register", json=register_data)
        if response.status_code == 200:
            user_data = response.json()
            print("✅ Registration Successful!")
            print(f"👤 New User: {user_data['name']} ({user_data['email']})")
        else:
            print(f"❌ Registration Failed: {response.status_code}")
            print(f"📄 Response: {response.text}")
            
    except Exception as e:
        print(f"❌ Registration Test Error: {e}")

if __name__ == "__main__":
    test_authentication()

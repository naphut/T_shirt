import React, { useState, useEffect } from 'react';
import { Language, Currency } from './types';
import { apiService } from './services/apiService';

const AppMinimal: React.FC = () => {
  const [lang, setLang] = useState<Language>(Language.EN);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const res = await apiService.getProducts();
        const formatted = res.data.map((p: any) => ({
          ...p,
          name: {
            en: p.name,
            kh: p.name,
            cn: p.name
          },
          description: {
            en: p.description || '',
            kh: p.description || '',
            cn: p.description || ''
          },
          price: parseFloat(p.price),
          colors: p.colors ? JSON.parse(p.colors) : [],
          sizes: p.sizes ? JSON.parse(p.sizes) : []
        }));
        setProducts(formatted);
        setError(null);
      } catch (err) {
        console.error("Error loading products:", err);
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
          <p className="text-lg">Loading Master Shirt Shop...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-lg shadow">
          <h1 className="text-2xl font-bold text-red-600 mb-4">❌ Error</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold">👕 Master Shirt Shop</h1>
            <div className="flex items-center space-x-4">
              <select 
                value={lang} 
                onChange={(e) => setLang(e.target.value as Language)}
                className="border rounded px-3 py-1"
              >
                <option value="en">English</option>
                <option value="kh">ភាសាខ្មែរ</option>
                <option value="cn">中文</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Welcome to Master Shirt Shop</h2>
          <p className="text-gray-600">Discover our amazing collection of shirts and apparel</p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gray-200 flex items-center justify-center">
                <img 
                  src={product.image || 'https://via.placeholder.com/300x200?text=Product'} 
                  alt={product.name.en}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">{product.name.en}</h3>
                <p className="text-gray-600 text-sm mb-3">{product.description.en}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-green-600">${product.price}</span>
                  <button className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800">
                    Add to Cart
                  </button>
                </div>
                <div className="mt-2 text-sm text-gray-500">
                  Category: {product.category?.name} | Stock: {product.stock}
                </div>
              </div>
            </div>
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products available</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p>&copy; 2024 Master Shirt Shop. All rights reserved.</p>
            <p className="text-sm mt-2">🔧 FastAPI Backend + React Frontend</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AppMinimal;

import React, { useState } from 'react';
import ProductList from './components/ProductList';
import Dashboard from './components/Dashboard';

function App() {
  const [products, setProducts] = useState([]);

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 font-sans">
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <span className="text-2xl font-bold text-blue-600 tracking-tight">E-Commerce Tracker</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-8 sm:px-6 lg:px-8">
        <div className="space-y-8">
          <Dashboard products={products} />
          <ProductList onProductsChange={setProducts} />
        </div>
      </main>
    </div>
  );
}

export default App;

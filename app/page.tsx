'use client';
import React, { useEffect, useState } from 'react';
import { ProductCard } from "@/components/ProductCard";
import axios from 'axios';
import { ProductSkeletonCard } from '@/components/ProductSkeletonCard';

const ProductPage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    const categories = ["All", ...new Set(products.map((product: any) => product.category)), "Favourites"];
    // console.log('Product categories:', categories);

    const getWishlistIds = (): number[] => {
      const ids: number[] = [];

      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);

        if (key && key.startsWith("wishlist_")) {
          const id = Number(key.replace("wishlist_", ""));
          ids.push(id);
        }
      }

      return ids;
    };

    const filteredProducts = products.filter((product: any) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      if (selectedCategory === "Favourites") {
        const wishlistIds = getWishlistIds();
        return wishlistIds.includes(product.id) && matchesSearch;
      }

      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      return matchesCategory && matchesSearch;
    });


    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await axios.get('https://fakestoreapi.com/products');
            console.log('Fetched products:', response.data);
            setProducts(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    }

    const searchByName = (event: React.ChangeEvent<HTMLInputElement>) => {
        // console.log('Searching for:', event.target.value);
        setSearchTerm(event.target.value);
    }

    useEffect(() => {
        // console.log('Welcome to the Premium Collection!');
        fetchProducts();
    }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold text-gray-900 mb-3">
              Premium Collection
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our handpicked selection of premium products designed for those who appreciate quality and style
            </p>
          </div>

          <div className='flex justify-center mb-8'>
            <input 
              type="text" 
              placeholder="Search products..."
              className="w-full max-w-md mx-auto px-6 py-3 rounded-2xl text-black border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={searchByName}
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gray-900 text-white shadow-lg scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {loading ? (
            Array.from({ length: 8}).map((_, index) => (
                <ProductSkeletonCard key={index} />
            ))
          ) : filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16 mt-12">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold mb-4">Can't find what you're looking for?</h2>
          <p className="text-lg mb-8 text-blue-100">Subscribe to our newsletter and be the first to know about new arrivals and exclusive offers</p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
'use client';
import React, { useState } from 'react';
import { Heart, Eye, ShoppingCart, Star } from 'lucide-react';
import Link from "next/link";

interface ProductProps {
    id: number;
    title: string;
    price: number;
    image: string;
    category: string;
};

export const ProductCard = ({ product }: { product: ProductProps }) => {
    const [isHovered, setIsHovered] = useState(false);

    const getWishlistItem = (productId: number) => {
        const item = localStorage.getItem(`wishlist_${productId}`);
        return item ? JSON.parse(item) : null;
    };

    const wishlistItem = getWishlistItem(product.id);
    // console.log(wishlistItem);

    const toggleWishlist = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if(wishlistItem) {
            localStorage.removeItem(`wishlist_${product.id}`);
            // console.log('Removed from wishlist:', product);
        } else {
            localStorage.setItem(`wishlist_${product.id}`, JSON.stringify(product));
            // console.log('Added to wishlist:', product);
        }
    }

    return (
        <Link 
            key={product.id}
            href={`/products/${product.id}`}
            className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Image Container */}
            <div className="relative overflow-hidden bg-gray-100 aspect-square">
                <img 
                    src={product.image} 
                    alt={product.title}
                    className={`w-full h-full object-contain transition-transform duration-700 ${isHovered ? 'scale-110' : 'scale-100'}`}
                /> 

                {/* Wishlist Button */}
                <div>
                    <button
                        onClick={toggleWishlist}
                        className={`absolute top-4 right-4 p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow ${
                            wishlistItem ? 'text-red-500' : 'text-gray-400 hover:text-gray-600'
                        }`}
                    >
                        <Heart className="w-5 h-5" />
                    </button>
                </div>
            </div>


            {/* Product Info */}
            <div className="p-5">
                <div className="mb-2">
                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">{product.category}</span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {product.title}
                </h3>

                {/* Price */}
                <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                </div>
            </div>
        </Link>
    );
}

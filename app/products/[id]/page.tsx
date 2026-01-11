'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from "next/navigation";
import { Heart, ChevronLeft, Star } from 'lucide-react';

// Define the interface for TypeScript safety
interface Product {
    id: number;
    title: string;
    price: number;
    category: string;
    description: string;
    image: string;
}

export default function ProductDetail() {
    const params = useParams();
    const router = useRouter();
    const id = params?.id as string;

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [error, setError] = useState(false);

    // 1. Fetch Product Data
    useEffect(() => {
        if (!id) return;

        const fetchProduct = async () => {
            try {
                const res = await fetch(`https://fakestoreapi.com/products/${id}`, {
                    cache: "no-store",
                });

                if (!res.ok) throw new Error('Failed to fetch');
                
                const data = await res.json();
                
                if (!data) {
                    setError(true);
                } else {
                    setProduct(data);
                }
            } catch (err) {
                console.error(err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    // 2. Check LocalStorage (Must be in useEffect to avoid Hydration Error)
    useEffect(() => {
        if (product) {
            const item = localStorage.getItem(`wishlist_${product.id}`);
            setIsWishlisted(!!item);
        }
    }, [product]);

    // 3. Handle Wishlist Toggle
    const toggleWishlist = () => {
        if (!product) return;

        if (isWishlisted) {
            localStorage.removeItem(`wishlist_${product.id}`);
            setIsWishlisted(false);
        } else {
            localStorage.setItem(`wishlist_${product.id}`, JSON.stringify(product));
            setIsWishlisted(true);
        }
    };

    // --- RENDER STATES ---

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 gap-4">
                <h2 className="text-2xl font-bold text-gray-800">Product Not Found</h2>
                <button 
                    onClick={() => router.back()}
                    className="text-blue-600 hover:underline"
                >
                    Go Back
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <a href="/" className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors group">
                        <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        <span className="ml-1 font-medium">Back to Products</span>
                    </a>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="space-y-4">
                        <div className="relative bg-gray-100 rounded-2xl overflow-hidden aspect-square group">
                            <img 
                                src={product.image} 
                                alt={product.title}
                                className="w-full h-full object-contain p-8 mix-blend-multiply"
                            />
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
                                {product.category}
                            </span>
                        </div>

                        <h1 className="text-4xl font-bold text-gray-900">
                            {product.title}
                        </h1>

                        <div className="flex items-center gap-2">
                            <div className="flex items-center">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                    key={i}
                                    className={`w-5 h-5 ${i < Math.ceil(product?.rating?.rate) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                                    />
                                ))}
                            </div>
                            <span className="text-sm font-medium text-gray-700">
                                {product?.rating?.rate} ({product?.rating?.count} reviews)
                            </span>
                        </div>

                        <div>
                            <p className="text-gray-700 leading-relaxed">
                                {product.description}
                            </p>
                        </div>

                        <div className="flex items-baseline gap-3">
                            <span className="text-4xl font-bold text-gray-900">
                                ${product.price}
                            </span>
                        </div>

                        <div className="flex gap-4 pt-4">
                            <button 
                                onClick={toggleWishlist}
                                className={`flex-1 py-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5
                                    ${isWishlisted 
                                        ? 'bg-red-50 text-red-600 border border-red-200' 
                                        : 'bg-gray-900 text-white hover:bg-gray-800'
                                    }`}
                            >
                                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                                {isWishlisted ? 'Saved to Wishlist' : 'Add to Wishlist'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
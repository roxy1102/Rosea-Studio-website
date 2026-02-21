import React from 'react';
import { motion as Motion } from "framer-motion";
import produit4 from "../assets/images/produit4.jpg";
import produit5 from "../assets/images/produit5.jpg";
import produit6 from "../assets/images/produit6.jpg";
import produit7 from "../assets/images/produit7.jpg";
import produit8 from "../assets/images/produit8.png";
import produit9 from "../assets/images/produit9.jpg";

function Shop() {
    const products = [
        {
            id: 1,
            image: produit4,
            name: "Crème Hydratante Intense",
            price: "4 500 Fcfa",
            category: "Soins Visage",
            rating: 4.9
        },
        {
            id: 2,
            image: produit5,
            name: "Sérum Éclat Vitaminé",
            price: "5 000 Fcfa",
            category: "Sérums",
            rating: 4.7
        },
        {
            id: 3,
            image: produit6,
            name: "Lotion Tonique Apaisante",
            price: "3 500 Fcfa",
            category: "Nettoyants",
            rating: 4.5
        },
        {
            id: 4,
            image: produit7,
            name: "Baume Lèvres Réparateur",
            price: "2 500 Fcfa",
            category: "Lèvres",
            rating: 4.8
        },
        {
            id: 5,
            image: produit8,
            name: "Masque Purifiant Aderma",
            price: "2 500 Fcfa",
            category: "Masques",
            rating: 4.6
        },
        {
            id: 6,
            image: produit9,
            name: "Sérum Anti-âge Global",
            price: "5 000 Fcfa",
            category: "Soins Visage",
            rating: 4.9
        },
        {
            id: 7,
            image: produit4,
            name: "Crème Boost",
            price: "3000 Fcfa",
            category: "Soins visage",
            rating: 4.9
        },
        {
            id: 8,
            image: produit5,
            name: "Crème Boost",
            price: "3000 Fcfa",
            category: "Soins visage",
            rating: 4.9
        },
        {
            id: 9,
            image: produit6,
            name: "Crème Boost",
            price: "3000 Fcfa",
            category: "Soins visage",
            rating: 4.9
        }
    ];

    return (
        <section className="py-20 bg-white min-h-screen">
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8">
                <Motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col items-center justify-center gap-6 mb-16 text-center"
                >
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight font-poppins">
                        Notre Boutique
                    </h1>
                    <p className="text-base md:text-lg text-gray-600 max-w-2xl">
                        Découvrez notre sélection exclusive de produits pour sublimer votre beauté naturelle.
                    </p>
                </Motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {products.map((product, index) => (
                        <Motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group flex flex-col h-full bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-rose-100"
                        >
                            {/* Image Container */}
                            <div className="aspect-square w-full overflow-hidden bg-gray-50 relative">
                                <img 
                                    src={product.image} 
                                    alt={product.name} 
                                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110" 
                                />
                                
                                {/* Hover Overlay (Add to Cart) */}
                                <div className="absolute inset-x-0 bottom-6 px-6 opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 hidden sm:block">
                                    <button className="w-full bg-black text-white font-bold py-4 rounded-2xl shadow-xl hover:bg-gray-900 transition-colors flex items-center justify-center gap-3 cursor-pointer">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                        </svg>
                                        Ajouter au panier
                                    </button>
                                </div>
                            </div>

                            {/* Product Info */}
                            <div className="flex-1 p-6 flex flex-col justify-between space-y-4">
                                <div className="space-y-2">
                                    <div className="flex justify-between items-start">
                                        <p className="text-xs font-semibold text-rose-500 uppercase tracking-widest">{product.category}</p>
                                        <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-full text-xs font-bold text-amber-600">
                                            <span>★</span>
                                            {product.rating}
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-rose-600 transition-colors leading-tight">
                                        {product.name}
                                    </h3>
                                </div>
                                
                                <div className="flex items-center justify-between mt-auto">
                                    <p className="text-2xl font-black text-gray-900">
                                        {product.price}
                                    </p>
                                    
                                    {/* Mobile Add Button */}
                                    <button className="sm:hidden p-3 bg-black text-white rounded-xl shadow-lg active:scale-95 transition-all">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </Motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Shop;
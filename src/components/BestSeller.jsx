import React from "react";
import { motion as Motion } from "framer-motion";
import produit4 from "../assets/images/produit4.jpg";
import produit5 from "../assets/images/produit5.jpg";
import produit6 from "../assets/images/produit6.jpg";
import produit7 from "../assets/images/produit7.jpg";
import produit8 from "../assets/images/produit8.png";
import produit9 from "../assets/images/produit9.jpg";

function BestSeller() {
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
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header Section */}
        <Motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 font-poppins mb-6">
            Nos Meilleures Ventes
          </h2>
          <p className="text-gray-600 text-lg md:text-xl">
            Découvrez les produits chouchous de nos clientes, plébiscités pour leur efficacité et leur qualité.
          </p>
        </Motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
          {products.map((product, index) => (
            <Motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.1,
                ease: [0.21, 0.47, 0.32, 0.98]
              }}
              className="group relative flex flex-col bg-white"
            >
              {/* Image Container */}
              <div className="aspect-square w-full overflow-hidden rounded-3xl bg-gray-50 relative mb-6 shadow-sm group-hover:shadow-xl transition-all duration-500">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Badge */}
                <span className="absolute top-5 left-5 bg-white/95 backdrop-blur-md px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-rose-600 rounded-full shadow-sm">
                  Best-seller
                </span>

                {/* Quick Action Overlay (Desktop) */}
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
              <div className="flex-1 space-y-3 px-2">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-rose-500 uppercase tracking-wider">{product.category}</p>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-rose-600 transition-colors leading-snug">
                      {product.name}
                    </h3>
                  </div>
                  <div className="flex items-center gap-1.5 bg-gray-50 px-2.5 py-1 rounded-lg text-sm font-bold text-gray-700">
                    <span className="text-amber-400">★</span>
                    {product.rating}
                  </div>
                </div>
                
                <p className="text-2xl font-black text-gray-900 font-poppins">
                  {product.price}
                </p>

                 {/* Mobile Add Button (Visible only on mobile) */}
                 <button className="w-full mt-4 sm:hidden bg-black text-white font-bold py-4 rounded-xl shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    Ajouter au panier
                  </button>
              </div>
            </Motion.div>
          ))}
        </div>

        {/* Footer Link */}
        <Motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <a href="#" className="inline-flex items-center justify-center px-10 py-4 border-2 border-gray-900 text-lg font-bold rounded-full text-gray-900 bg-white hover:bg-black hover:text-white transition-all duration-300 transform hover:scale-105 shadow-md">
            Voir tout le catalogue
          </a>
        </Motion.div>
      </div>
    </section>
  );
}

export default BestSeller;
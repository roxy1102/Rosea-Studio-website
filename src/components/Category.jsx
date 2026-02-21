import React from "react";
import { motion as Motion } from "framer-motion";
import produit1 from "../assets/images/produit1.png";
import produit2 from "../assets/images/produit2.jpg";
import produit3 from "../assets/images/produit3.png";

function Category() {
  const categories = [
    { id: 1, image: produit1, title: "Crème Visage" },
    { id: 2, image: produit2, title: "Sérum" },
    { id: 3, image: produit3, title: "Lotion Tonique" },
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 gap-6 text-center md:text-left">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 font-poppins mb-4">
              Acheter par catégories
            </h2>
            <p className="text-gray-600 text-lg md:text-xl">
              Nous proposons une large gamme de produits de beauté
            </p>
          </div>
          
          <a href="#" className="hidden md:inline-flex items-center text-rose-600 font-semibold hover:text-rose-700 transition-all duration-300 group">
            Voir tout
            <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {categories.map((cat, index) => (
            <Motion.a 
              key={cat.id} 
              href="#" 
              initial={{ opacity: 0,y: 30}}
              whileInView={{ opacity: 1, y: 0}}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2}}
              
              className={`group relative block overflow-hidden rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-500 ${index === 2 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
            >
              <div className="aspect-4/5 sm:aspect-3/4 md:aspect-4/5 w-full overflow-hidden bg-gray-200">
                <img 
                  src={cat.image} 
                  alt={cat.title} 
                  className="h-full w-full object-cover object-center transition-transform duration-1000 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full">
                <h3 className="text-white text-2xl md:text-3xl font-bold transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  {cat.title}
                </h3>
                <span className="inline-block mt-3 text-white/90 text-sm font-medium opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                  Découvrir la collection &rarr;
                </span>
              </div>
            </Motion.a>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
            <a href="#" className="inline-flex items-center px-8 py-3 bg-white border border-rose-200 text-rose-600 font-bold rounded-full shadow-sm hover:bg-rose-50 transition-colors">
            Voir tout le catalogue
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Category;
import React from "react";
import { motion as Motion } from "framer-motion";
import photo1 from "../assets/images/photo_1.png";
import photo2 from "../assets/images/photo_2.png";

function Reviews() {
  const reviews = [
    {
      id: 1,
      name: "Awa Diop",
      rating: 5,
      comment: "Des produits incroyables! Ma peau est transformée depuis que j'utilise la gamme hydratante. Je recommande vivement!",
      image: photo1,
      role: "Cliente fidèle"
    },
    {
      id: 2,
      name: "Fatou Ndiaye",
      rating: 5,
      comment: "Livraison rapide et emballage soigné. Le sérum éclat est devenu un indispensable de ma routine. Merci Roséa Studio!",
      image: photo2,
      role: "Nouvelle cliente"
    },
    {
      id: 3,
      name: "Aminata Sow",
      rating: 4,
      comment: "Le service client est au top, très réactif. Les produits sont de très bonne qualité, surtout le masque purifiant.",
      image: photo1,
      role: "Cliente vérifiée"
    }
  ];

  return (
    <section className="bg-white py-16 md:py-24 px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <Motion.div 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 font-poppins mb-6">
            Ce que disent nos clientes
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
            Découvrez les témoignages de celles qui nous font confiance au quotidien.
          </p>
        </Motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {reviews.map((review, index) => (
            <Motion.div 
              key={review.id} 
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                ease: [0.21, 0.47, 0.32, 0.98]
              }}
              className={`bg-gray-50 p-8 md:p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 border border-transparent hover:border-rose-100 flex flex-col h-full ${index === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                    <img 
                    src={review.image} 
                    alt={review.name} 
                    className="w-16 h-16 rounded-full object-cover ring-4 ring-white shadow-sm"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-rose-500 text-white p-1 rounded-full border-2 border-white">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                        </svg>
                    </div>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">{review.name}</h3>
                  <p className="text-sm font-medium text-rose-500 uppercase tracking-wide">{review.role}</p>
                </div>
              </div>

              <div className="flex mb-6">
                {[...Array(5)].map((_, i) => (
                  <Motion.svg 
                    key={i}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + (i * 0.1), type: "spring", stiffness: 200 }}
                    className={`w-6 h-6 ${i < review.rating ? "text-amber-400" : "text-gray-200"}`} 
                    fill="currentColor" 
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </Motion.svg>
                ))}
              </div>

              <p className="text-gray-700 italic text-lg leading-relaxed flex-1">
                "{review.comment}"
              </p>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Reviews;
import React from "react";
import { motion as Motion } from "framer-motion";
import { FaRegCreditCard } from "react-icons/fa6";
import { GrChatOption } from "react-icons/gr";
import { LiaShippingFastSolid } from "react-icons/lia";

function Info() {
    const items = [
        {
            icon: <FaRegCreditCard className="text-3xl text-black"/>,
            title: "Paiement Flexible",
            desc: "Payez en toute sécurité avec plusieurs types de cartes de crédit."
        },
        {
            icon: <GrChatOption  className="text-3xl text-black" />,
            title: "Support Client",
            desc: "Une réponse rapide à toutes vos préoccupations et questions."
        },
        {
            icon: <LiaShippingFastSolid  className="text-3xl text-black" />,
            title: "Livraison Gratuite",
            desc: "Bénéficiez de la livraison offerte pour toute commande supérieure à 10 000 Fcfa."
        }
    ];

    return(
      <section className="px-6 md:px-12 py-12 md:py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
            {items.map((item, index) => (
                <Motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ 
                        duration: 0.8, 
                        delay: index * 0.2,
                        ease: [0.21, 0.47, 0.32, 0.98]
                    }}
                    className={`flex flex-col items-center text-center gap-4 p-8 rounded-3xl hover:bg-pink-50/50 transition-all duration-500 border border-transparent hover:border-pink-100 ${index === 2 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
                >
                    <div className="w-20 h-20 bg-pink-100/50 rounded-full flex items-center justify-center mb-2">
                        {item.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed">
                        {item.desc}
                    </p>
                </Motion.div>
            ))}
        </div>
      </section>
    )
}
export default Info;
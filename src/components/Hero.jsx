import React from 'react';
import { motion as Motion } from "framer-motion";
import hero from "../assets/images/hero.png";

function Hero() {
    return(
      <section className="bg-gray-100 py-10 md:py-20 px-6 md:px-12 lg:px-30 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">

            <Motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="flex flex-col gap-6 max-w-xl text-center md:text-left"
            >

                <h1 className="text-4xl md:text-6xl font-bold text-black leading-tight">
                    Make Your Skin Pop <br className="hidden md:block" />
                    with ROSEA STUDIO
                </h1>

                <p className="text-base md:text-lg text-gray-600">
                    We care about your skin at ROSEA STUDIO. <br className="hidden md:block" />
                    Your glow is our top priority.
                </p>

                <Motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-black text-white px-8 py-4 rounded-full text-lg font-bold w-fit mx-auto md:mx-0 hover:bg-gray-800 transition shadow-lg cursor-pointer"
                >
                    Shop Now
                </Motion.button>
            </Motion.div>

            <Motion.div 
                initial={{ opacity: 0, scale: 0.8, x: 50 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 1, ease: [0.21, 0.47, 0.32, 0.98], delay: 0.2 }}
                className="w-full max-w-sm md:max-w-md"
            >
                <img 
                  src={hero}
                  alt="hero"
                  className="w-full h-auto object-contain drop-shadow-2xl"
                 />
            </Motion.div>
        </div>
      </section>
    
    )
}
export default Hero;
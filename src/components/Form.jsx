import React from "react";
import { motion as Motion } from "framer-motion";

function Form() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-gray-50 px-6 overflow-hidden">
      <Motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="max-w-4xl mx-auto bg-white rounded-[3rem] p-8 md:p-16 shadow-xl border border-gray-100"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 font-poppins mb-4">
            Besoin d'un conseil ?
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-xl mx-auto">
            Discutez avec nos experts en soins de la peau pour trouver votre routine idéale.
          </p>
        </div>

        <form className="max-w-2xl mx-auto flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-2"
            >
                <label className="text-sm font-bold text-gray-700 ml-1 uppercase tracking-wider">Nom Complet</label>
                <input
                    type="text"
                    placeholder="Votre nom"
                    className="w-full bg-gray-50 border-2 border-transparent px-6 py-4 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-rose-300 focus:bg-white transition-all duration-300 shadow-inner"
                />
            </Motion.div>
            <Motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-2"
            >
                <label className="text-sm font-bold text-gray-700 ml-1 uppercase tracking-wider">Email</label>
                <input
                    type="email"
                    placeholder="votre@email.com"
                    className="w-full bg-gray-50 border-2 border-transparent px-6 py-4 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-rose-300 focus:bg-white transition-all duration-300 shadow-inner"
                />
            </Motion.div>
          </div>
          
          <Motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-2"
          >
            <label className="text-sm font-bold text-gray-700 ml-1 uppercase tracking-wider">Votre Message</label>
            <textarea
                placeholder="Comment pouvons-nous vous aider ?"
                rows="4"
                className="w-full bg-gray-50 border-2 border-transparent px-6 py-4 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-rose-300 focus:bg-white resize-none transition-all duration-300 shadow-inner"
            ></textarea>
          </Motion.div>

          <Motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center mt-4"
          >
            <button
              type="submit"
              className="w-full md:w-fit bg-black text-white px-12 py-5 text-lg font-bold rounded-2xl hover:bg-rose-600 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 active:scale-95 cursor-pointer"
            >
              Envoyer ma demande
            </button>
          </Motion.div>
        </form>
      </Motion.div>
    </section>
  );
}

export default Form;

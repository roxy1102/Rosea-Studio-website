import React from "react";
import logo from "../../assets/images/logo.png";
import { FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 pb-12 border-b border-gray-800">
          
          {/* Logo Section */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <img src={logo} alt="Logo" className="h-16 w-auto object-contain brightness-0 invert" />
            <p className="text-gray-400 text-center md:text-left max-w-xs text-sm leading-relaxed">
              Votre beauté est notre passion. Découvrez des soins naturels et efficaces pour une peau éclatante.
            </p>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-wrap justify-center gap-8 md:gap-12">
            {['HOME', 'SHOP', 'ABOUT US', 'CONTACT'].map((item) => (
              <a 
                key={item}
                href="#" 
                className="text-sm font-bold tracking-[0.2em] hover:text-rose-400 transition-all duration-300 relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-6">
            {[
              { icon: <FaWhatsapp />, label: 'WhatsApp' },
              { icon: <FaInstagram />, label: 'Instagram' },
              { icon: <FaFacebookF />, label: 'Facebook' }
            ].map((social, idx) => (
              <a 
                key={idx}
                href="#" 
                aria-label={social.label}
                className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-900 text-xl hover:bg-rose-600 hover:text-white transition-all duration-300 transform hover:scale-110"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Copyright Section */}
        <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 text-xs font-medium tracking-wider">
          <p>© {currentYear} ROSEA STUDIO. TOUS DROITS RÉSERVÉS.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">POLITIQUE DE CONFIDENTIALITÉ</a>
            <a href="#" className="hover:text-white transition-colors">CGV</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

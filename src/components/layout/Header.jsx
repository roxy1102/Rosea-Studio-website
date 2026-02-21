import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HiMenuAlt3, HiX } from 'react-icons/hi'; 
import logo from '../../assets/images/logo.png';
import { IoSearchOutline } from 'react-icons/io5';
import { FiShoppingCart } from 'react-icons/fi';

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const handleContactClick = (e) => {
    // Si nous sommes déjà sur la page d'accueil, on scrolle
    if (location.pathname === '/') {
      e.preventDefault();
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
      setIsOpen(false); // Fermer le menu mobile si ouvert
    } else {
      // Sinon, on laisse le Link naviguer vers la home
      // La navigation vers "/" se fera normalement via le composant Link
      setIsOpen(false);
    }
  };

  return (
    <header className="flex items-center justify-between px-8 py-4 bg-pink-10 shadow-sm relative z-100">
      
      {/* Logo */}
      <Link to="/" onClick={() => setIsOpen(false)}>
        <img
          src={logo}
          alt="Logo"
          className="w-24 md:w-32 h-auto"
        />
      </Link>

      {/* Mobile Menu Button */}
      <button 
        className="text-3xl md:hidden cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        {isOpen ? <HiX /> : <HiMenuAlt3 />}
      </button>

      {/* Navigation */}
      <nav className={`
        ${isOpen ? 'flex' : 'hidden'}
        md:flex absolute md:static top-full left-0 right-0
        flex-col md:flex-row items-center gap-4 md:gap-8
        bg-pink-10 md:bg-transparent
        py-6 md:py-0 shadow-lg md:shadow-none
        z-50
      `}>
        
        {/* Links styled like buttons */}
        <Link
          to="/"
          onClick={() => setIsOpen(false)}
          className="px-4 py-2 rounded font-semibold text-black hover:bg-pink-200 transition"
        >
          HOME
        </Link>

        <Link
          to="/shop"
          onClick={() => setIsOpen(false)}
          className="px-4 py-2 rounded font-semibold text-black hover:bg-pink-200 transition"
        >
          SHOP
        </Link>

        <Link
          to="/aboutUs"
          onClick={() => setIsOpen(false)}
          className="px-4 py-2 rounded font-semibold text-black hover:bg-pink-200 transition"
        >
          ABOUT US
        </Link>

         <Link
          to="/#contact"
          onClick={handleContactClick}
          className="px-4 py-2 rounded font-semibold text-black hover:bg-pink-200 transition"
        >
          CONTACT
        </Link>

        <div className="flex items-center gap-4 mt-4 md:mt-0">
          <IoSearchOutline className="text-2xl cursor-pointer hover:text-pink-600 transition" />
          <FiShoppingCart className="text-2xl cursor-pointer hover:text-pink-600 transition" />
        </div>
      </nav>
    </header>
  );
}

export default Header;

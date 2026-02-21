import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/layout/Header.jsx';
import Shop from './pages/shop.jsx';
import AboutUs from './pages/aboutUs.jsx';
import Hero from './components/Hero.jsx';
import Info from './components/Info.jsx';
import Category from './components/Category.jsx';
import BestSeller from './components/BestSeller.jsx';
import Reviews from './components/Reviews.jsx';
import Form from './components/Form.jsx';
import Footer from './components/layout/Footer.jsx';

// Composant pour gérer le scroll vers l'ancre quand l'URL change
function ScrollToHash() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        // Un petit délai pour s'assurer que le contenu est rendu
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [hash]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToHash />
      <Header />
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <Info />
            <Category />
            <BestSeller />
            <Reviews />
            <Form />
          </>
        } />
        <Route path="/shop" element={<Shop />} />
        <Route path="/aboutUs" element={<AboutUs />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
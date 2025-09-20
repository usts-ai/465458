import React, { useEffect } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import TrendingProducts from '../components/TrendingProducts';
import FeaturedVendors from '../components/FeaturedVendors';
import Features from '../components/Features';
import NewsletterCTA from '../components/NewsletterCTA';
import Footer from '../components/Footer';
import { motion, useScroll, useSpring } from 'framer-motion';

const HomePage: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Effet de scroll fluide
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Barre de progression du scroll */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[var(--primary-color)] origin-left z-50"
        style={{ scaleX }}
      />

      <Header />
      
      <main className="flex-grow">
        <Hero />
        <Categories />
        <TrendingProducts />
        <FeaturedVendors />
        <Features />
        <NewsletterCTA />
      </main>

      <Footer />

      {/* Bouton retour en haut fixe */}
      <motion.button
        className="fixed bottom-6 right-6 bg-[var(--primary-color)] text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center z-40"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        initial={{ opacity: 0, y: 20 }}
        animate={{ 
          opacity: scrollYProgress.get() > 0.2 ? 1 : 0,
          y: scrollYProgress.get() > 0.2 ? 0 : 20
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      </motion.button>
    </div>
  );
};

export default HomePage;

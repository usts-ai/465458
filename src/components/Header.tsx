import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaShoppingCart, FaSearch, FaUser, FaStore, FaBars, FaTimes } from 'react-icons/fa';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const headerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const menuItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5
      }
    })
  };

  const menuItems = [
    { name: 'Accueil', href: '#' },
    { name: 'Catégories', href: '#categories' },
    { name: 'Tendances', href: '#trending' },
    { name: 'Boutiques', href: '#stores' },
    { name: 'À propos', href: '#about' }
  ];

  return (
    <motion.header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
      initial="hidden"
      animate="visible"
      variants={headerVariants}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <motion.div 
          className="flex items-center"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <a href="#" className="text-2xl font-bold text-primary">
            <span className="text-[var(--primary-color)]">Market</span>
            <span className="text-[var(--secondary-color)]">Place</span>
          </a>
        </motion.div>

        {/* Navigation desktop */}
        <nav className="hidden md:flex space-x-6">
          {menuItems.map((item, i) => (
            <motion.a
              key={i}
              href={item.href}
              className="font-medium hover:text-[var(--primary-color)] transition-colors"
              custom={i}
              variants={menuItemVariants}
            >
              {item.name}
            </motion.a>
          ))}
        </nav>

        {/* Icons */}
        <div className="hidden md:flex items-center space-x-6">
          <motion.div 
            className="relative group"
            whileHover={{ scale: 1.1 }}
          >
            <FaSearch className="text-xl cursor-pointer hover:text-[var(--primary-color)] transition-colors" />
          </motion.div>
          <motion.div 
            className="relative group"
            whileHover={{ scale: 1.1 }}
          >
            <FaShoppingCart className="text-xl cursor-pointer hover:text-[var(--primary-color)] transition-colors" />
            <span className="absolute -top-2 -right-2 bg-[var(--primary-color)] text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">3</span>
          </motion.div>
          <motion.div 
            className="relative group"
            whileHover={{ scale: 1.1 }}
          >
            <FaUser className="text-xl cursor-pointer hover:text-[var(--primary-color)] transition-colors" />
          </motion.div>
          <motion.div 
            className="relative group"
            whileHover={{ scale: 1.1 }}
          >
            <FaStore className="text-xl cursor-pointer hover:text-[var(--primary-color)] transition-colors" />
          </motion.div>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            className="text-gray-800 focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <FaTimes className="text-2xl" />
            ) : (
              <FaBars className="text-2xl" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <motion.div 
          className="md:hidden bg-white absolute top-full left-0 w-full shadow-lg py-4"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="container mx-auto px-4 flex flex-col space-y-4">
            {menuItems.map((item, i) => (
              <motion.a
                key={i}
                href={item.href}
                className="font-medium py-2 hover:text-[var(--primary-color)] transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </motion.a>
            ))}
            <div className="flex space-x-6 py-2">
              <FaSearch className="text-xl" />
              <div className="relative">
                <FaShoppingCart className="text-xl" />
                <span className="absolute -top-2 -right-2 bg-[var(--primary-color)] text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">3</span>
              </div>
              <FaUser className="text-xl" />
              <FaStore className="text-xl" />
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;

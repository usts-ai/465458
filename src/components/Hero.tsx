import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaStore, FaShoppingBag } from 'react-icons/fa';

const Hero: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  const statsItems = [
    { icon: <FaStore className="text-[var(--primary-color)] text-2xl" />, count: '1500+', label: 'Vendeurs' },
    { icon: <FaShoppingBag className="text-[var(--secondary-color)] text-2xl" />, count: '25000+', label: 'Produits' },
  ];

  return (
    <motion.section 
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Cercles décoratifs en arrière-plan */}
      <motion.div 
        className="absolute top-[10%] right-[10%] w-64 h-64 rounded-full bg-[var(--pink-accent)] opacity-20"
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, 10, 0],
          y: [0, -10, 0]
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity,
          repeatType: "reverse" 
        }}
      />
      <motion.div 
        className="absolute bottom-[10%] left-[5%] w-40 h-40 rounded-full bg-[var(--secondary-color)] opacity-20"
        animate={{ 
          scale: [1, 1.3, 1],
          x: [0, -10, 0],
          y: [0, 10, 0]
        }}
        transition={{ 
          duration: 6, 
          repeat: Infinity,
          repeatType: "reverse",
          delay: 1
        }}
      />
      <motion.div 
        className="absolute top-[40%] left-[20%] w-24 h-24 rounded-full bg-[var(--accent-color)] opacity-20"
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, 15, 0],
          y: [0, 15, 0]
        }}
        transition={{ 
          duration: 7, 
          repeat: Infinity,
          repeatType: "reverse",
          delay: 0.5
        }}
      />

      {/* Contenu principal */}
      <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="order-2 lg:order-1">
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
            variants={itemVariants}
          >
            <span className="block">Votre <span className="text-[var(--primary-color)]">Shopping</span></span>
            <span className="block">Simplement <span className="text-[var(--secondary-color)]">Meilleur</span></span>
          </motion.h1>
          
          <motion.p 
            className="text-lg text-gray-600 mb-8 max-w-lg"
            variants={itemVariants}
          >
            Découvrez une expérience d'achat unique avec des milliers de vendeurs indépendants 
            proposant des produits de qualité. Commencez votre expérience dès maintenant !
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap gap-4 mb-12"
            variants={itemVariants}
          >
            <motion.button 
              className="bg-[var(--primary-color)] hover:bg-[#d60020] text-white font-medium py-3 px-8 rounded-full flex items-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Explorer <FaArrowRight className="ml-2" />
            </motion.button>
            
            <motion.button 
              className="border-2 border-[var(--primary-color)] text-[var(--primary-color)] hover:bg-[var(--primary-color)] hover:text-white font-medium py-3 px-8 rounded-full transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Devenir vendeur
            </motion.button>
          </motion.div>
          
          <motion.div 
            className="flex items-center gap-8"
            variants={itemVariants}
          >
            {statsItems.map((stat, index) => (
              <div key={index} className="flex items-center">
                {stat.icon}
                <div className="ml-3">
                  <div className="font-bold text-2xl">{stat.count}</div>
                  <div className="text-gray-600 text-sm">{stat.label}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
        
        <motion.div 
          className="order-1 lg:order-2 relative"
          variants={itemVariants}
        >
          <motion.img 
            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            alt="Shopping experience"
            className="rounded-2xl shadow-xl w-full h-auto object-cover max-h-[500px]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          />
          
          {/* Badge flottant */}
          <motion.div 
            className="absolute -left-5 -bottom-5 bg-white rounded-xl shadow-lg p-4 flex items-center w-56"
            animate={{ 
              y: [0, -10, 0],
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity,
              repeatType: "reverse" 
            }}
          >
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80" 
              alt="Customer"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="ml-3">
              <div className="text-sm font-medium">Sarah L.</div>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xs">★</span>
                ))}
              </div>
            </div>
          </motion.div>
          
          {/* Badge flottant 2 */}
          <motion.div 
            className="absolute -right-5 top-1/4 bg-white rounded-xl shadow-lg p-3"
            animate={{ 
              y: [0, 10, 0],
              rotate: [0, 3, 0]
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity,
              repeatType: "reverse",
              delay: 1
            }}
          >
            <div className="text-sm font-semibold">Livraison Gratuite</div>
            <div className="text-xs text-gray-500">Pour les commandes > 50€</div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Hero;

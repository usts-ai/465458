import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaHeart, FaShoppingCart, FaRegHeart } from 'react-icons/fa';

const TrendingProducts: React.FC = () => {
  // Produits mockés
  const products = [
    {
      id: 1,
      name: 'Écouteurs sans fil premium',
      description: 'Écouteurs bluetooth avec réduction de bruit active et autonomie de 24h',
      price: 149.99,
      oldPrice: 199.99,
      rating: 4.8,
      reviews: 342,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
      vendor: {
        name: 'ElectroShop',
        verified: true
      },
      badge: 'Populaire'
    },
    {
      id: 2,
      name: 'Sac à main en cuir véritable',
      description: 'Sac à main élégant en cuir italien de première qualité',
      price: 89.90,
      oldPrice: 120,
      rating: 4.6,
      reviews: 218,
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
      vendor: {
        name: 'ModeFrance',
        verified: true
      },
      badge: 'Tendance'
    },
    {
      id: 3,
      name: 'Montre connectée sport',
      description: 'Montre connectée avec GPS intégré et suivi d\'activités sportives',
      price: 129.99,
      oldPrice: 159.99,
      rating: 4.5,
      reviews: 186,
      image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
      vendor: {
        name: 'SportTech',
        verified: true
      },
      badge: 'Nouveau'
    },
    {
      id: 4,
      name: 'Lampe de bureau design',
      description: 'Lampe de bureau avec chargeur sans fil et réglage de luminosité',
      price: 69.90,
      oldPrice: 89.90,
      rating: 4.7,
      reviews: 124,
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
      vendor: {
        name: 'MaisonDeco',
        verified: false
      },
      badge: 'Promotion'
    },
    {
      id: 5,
      name: 'Diffuseur d\'huiles essentielles',
      description: 'Diffuseur aromatique avec LED multicolores et arrêt automatique',
      price: 39.99,
      oldPrice: 59.99,
      rating: 4.9,
      reviews: 97,
      image: 'https://images.unsplash.com/photo-1602928298819-c632efbf5329?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
      vendor: {
        name: 'BienEtreBio',
        verified: true
      },
      badge: 'Eco-friendly'
    },
    {
      id: 6,
      name: 'Enceinte bluetooth portable',
      description: 'Enceinte waterproof avec 20h d\'autonomie et son immersif à 360°',
      price: 79.99,
      oldPrice: 99.99,
      rating: 4.4,
      reviews: 256,
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
      vendor: {
        name: 'AudioPro',
        verified: true
      },
      badge: 'Meilleure vente'
    },
    {
      id: 7,
      name: 'Sneakers édition limitée',
      description: 'Baskets en édition spéciale, design exclusif et confort premium',
      price: 119.90,
      oldPrice: 149.90,
      rating: 4.8,
      reviews: 167,
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
      vendor: {
        name: 'UrbanStyle',
        verified: true
      },
      badge: 'Édition limitée'
    },
    {
      id: 8,
      name: 'Caméra d\'action 4K',
      description: 'Caméra étanche avec stabilisation d\'image et WiFi intégré',
      price: 159.99,
      oldPrice: 199.99,
      rating: 4.6,
      reviews: 203,
      image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
      vendor: {
        name: 'PhotoVideo',
        verified: true
      },
      badge: 'Recommandé'
    }
  ];

  // État pour les favoris
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = (productId: number) => {
    if (favorites.includes(productId)) {
      setFavorites(favorites.filter(id => id !== productId));
    } else {
      setFavorites([...favorites, productId]);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.1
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

  const categories = ['Tous', 'Électronique', 'Mode', 'Maison', 'Beauté', 'Sport', 'Bijoux'];
  const [activeCategory, setActiveCategory] = useState('Tous');

  return (
    <section id="trending" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Produits Tendances</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez notre sélection des produits les plus populaires et les mieux notés par nos clients.
          </p>
        </motion.div>

        {/* Filtres de catégories */}
        <motion.div 
          className="flex flex-wrap justify-center gap-3 mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {categories.map((category, index) => (
            <motion.button
              key={index}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === category 
                  ? 'bg-[var(--primary-color)] text-white' 
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Liste des produits */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              className="bg-white rounded-xl overflow-hidden shadow-md card-hover"
              variants={itemVariants}
            >
              <div className="relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-56 object-cover object-center"
                />
                {product.badge && (
                  <span className="absolute top-3 left-3 bg-[var(--primary-color)] text-white text-xs font-medium px-3 py-1 rounded-full">
                    {product.badge}
                  </span>
                )}
                <motion.button 
                  className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md"
                  onClick={() => toggleFavorite(product.id)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {favorites.includes(product.id) ? (
                    <FaHeart className="text-[var(--primary-color)]" />
                  ) : (
                    <FaRegHeart className="text-gray-400" />
                  )}
                </motion.button>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-gray-500 mr-1">Par</span>
                    <span className="text-sm font-medium">{product.vendor.name}</span>
                    {product.vendor.verified && (
                      <svg className="w-4 h-4 text-blue-500 ml-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  <div className="flex items-center">
                    <FaStar className="text-yellow-400 mr-1" />
                    <span className="text-sm font-medium">{product.rating}</span>
                    <span className="text-xs text-gray-500 ml-1">({product.reviews})</span>
                  </div>
                </div>

                <h3 className="font-semibold text-lg mb-1 line-clamp-1">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-lg font-bold">{product.price.toFixed(2)} €</span>
                    {product.oldPrice && (
                      <span className="text-gray-400 text-sm line-through ml-2">{product.oldPrice.toFixed(2)} €</span>
                    )}
                  </div>
                  <motion.button 
                    className="bg-[var(--primary-color)] text-white rounded-full p-2.5"
                    whileHover={{ scale: 1.1, backgroundColor: "#d60020" }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaShoppingCart />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bouton voir plus */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <motion.button 
            className="bg-transparent border-2 border-[var(--primary-color)] text-[var(--primary-color)] hover:bg-[var(--primary-color)] hover:text-white px-8 py-3 rounded-full font-medium transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir plus de produits
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default TrendingProducts;

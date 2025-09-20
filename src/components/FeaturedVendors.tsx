import React from 'react';
import { motion } from 'framer-motion';
import { FaShop, FaCheck, FaArrowRight } from 'react-icons/fa6';

const FeaturedVendors: React.FC = () => {
  const vendors = [
    {
      id: 1,
      name: 'ElectroShop',
      description: 'Spécialiste en électronique et gadgets high-tech avec plus de 500 produits.',
      logo: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
      productCount: 523,
      rating: 4.8,
      background: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 2,
      name: 'ModeFrance',
      description: 'Créateurs de mode française avec des pièces uniques et éthiques.',
      logo: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
      productCount: 378,
      rating: 4.7,
      background: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 3,
      name: 'MaisonDeco',
      description: 'Articles de décoration intérieure pour tous les styles et budgets.',
      logo: 'https://images.unsplash.com/photo-1606744888344-493238951221?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
      productCount: 412,
      rating: 4.6,
      background: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 4,
      name: 'BienEtreBio',
      description: 'Produits de bien-être naturels et bio, testés et approuvés.',
      logo: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
      productCount: 267,
      rating: 4.9,
      background: 'https://images.unsplash.com/photo-1598454444376-771674a01d5e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80'
    }
  ];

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

  return (
    <section id="stores" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center justify-center bg-pink-100 text-[var(--primary-color)] rounded-full px-4 py-1 mb-4">
            <FaShop className="mr-2" /> Vendeurs Vedettes
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nos boutiques partenaires</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez nos vendeurs vérifiés proposant des produits de qualité et un service client exceptionnel.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {vendors.map((vendor) => (
            <motion.div
              key={vendor.id}
              className="relative overflow-hidden rounded-xl shadow-lg card-hover h-64"
              variants={itemVariants}
            >
              {/* Fond avec image floutée */}
              <div className="absolute inset-0">
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40 z-10"></div>
                <img 
                  src={vendor.background} 
                  alt={vendor.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Contenu */}
              <div className="relative z-20 flex h-full p-6 text-white">
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center mb-3">
                      <div className="w-12 h-12 bg-white rounded-full mr-4 overflow-hidden flex-shrink-0">
                        <img 
                          src={vendor.logo} 
                          alt={`${vendor.name} logo`} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="flex items-center">
                          <h3 className="text-xl font-bold">{vendor.name}</h3>
                          <div className="ml-2 bg-blue-500 rounded-full p-0.5">
                            <FaCheck className="text-xs" />
                          </div>
                        </div>
                        <div className="flex items-center text-sm">
                          <span>{vendor.rating} ⭐</span>
                          <span className="mx-2">•</span>
                          <span>{vendor.productCount} produits</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-200 mb-4">{vendor.description}</p>
                  </div>

                  <motion.button 
                    className="self-start bg-white text-black px-5 py-2 rounded-full flex items-center font-medium text-sm group"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Visiter la boutique 
                    <motion.span 
                      className="ml-2" 
                      initial={{ x: 0 }}
                      whileHover={{ x: 3 }}
                      transition={{ duration: 0.3 }}
                    >
                      <FaArrowRight />
                    </motion.span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="text-center mt-10"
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
            Voir toutes les boutiques
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedVendors;

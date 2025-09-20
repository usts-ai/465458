import React from 'react';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaTruck, FaUndo, FaHeadset, FaLock, FaUserCheck } from 'react-icons/fa';

const Features: React.FC = () => {
  const features = [
    {
      icon: <FaShieldAlt className="text-[var(--primary-color)] text-3xl" />,
      title: "Qualité garantie",
      description: "Tous nos vendeurs sont soigneusement vérifiés et leurs produits contrôlés."
    },
    {
      icon: <FaTruck className="text-[var(--secondary-color)] text-3xl" />,
      title: "Livraison rapide",
      description: "Livraison express disponible sur la plupart des produits dans toute la France."
    },
    {
      icon: <FaUndo className="text-[var(--accent-color)] text-3xl" />,
      title: "Retours sans tracas",
      description: "Retours gratuits pendant 30 jours si vous n'êtes pas satisfait."
    },
    {
      icon: <FaHeadset className="text-[var(--primary-color)] text-3xl" />,
      title: "Support client 24/7",
      description: "Notre équipe est à votre service à tout moment pour vous aider."
    },
    {
      icon: <FaLock className="text-[var(--secondary-color)] text-3xl" />,
      title: "Paiements sécurisés",
      description: "Transactions cryptées et multiples options de paiement disponibles."
    },
    {
      icon: <FaUserCheck className="text-[var(--accent-color)] text-3xl" />,
      title: "Vendeurs vérifiés",
      description: "Tous les vendeurs passent par un processus de vérification rigoureux."
    }
  ];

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

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Pourquoi nous choisir</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Notre marketplace offre une expérience d'achat unique avec des garanties 
            et des services qui vous assurent une satisfaction totale.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index} 
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mb-5">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="mt-16 p-8 bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] rounded-2xl text-white text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            La plateforme qui révolutionne l'e-commerce multi-vendeurs
          </h3>
          <p className="mb-6 max-w-2xl mx-auto">
            Rejoignez des milliers de clients satisfaits et découvrez pourquoi notre marketplace 
            est en train de transformer l'expérience d'achat en ligne.
          </p>
          <motion.button 
            className="bg-white text-[var(--primary-color)] font-medium px-8 py-3 rounded-full"
            whileHover={{ scale: 1.05, boxShadow: "0px 5px 15px rgba(0,0,0,0.1)" }}
            whileTap={{ scale: 0.95 }}
          >
            Commencer votre shopping
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;

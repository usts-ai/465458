import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaHeart } from 'react-icons/fa';

const Footer: React.FC = () => {
  const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const footerLinks = [
    {
      title: 'MarketPlace',
      links: [
        { name: 'À propos', href: '#' },
        { name: 'Nos services', href: '#' },
        { name: 'Carrières', href: '#' },
        { name: 'Blog', href: '#' }
      ]
    },
    {
      title: 'Aide',
      links: [
        { name: 'FAQ', href: '#' },
        { name: 'Livraison', href: '#' },
        { name: 'Retours', href: '#' },
        { name: 'Confidentialité', href: '#' }
      ]
    },
    {
      title: 'Vendeurs',
      links: [
        { name: 'Devenir vendeur', href: '#' },
        { name: 'Termes vendeurs', href: '#' },
        { name: 'Succès stories', href: '#' },
        { name: 'Centre d\'aide', href: '#' }
      ]
    },
    {
      title: 'Nous contacter',
      links: [
        { name: 'support@marketplace.fr', href: 'mailto:support@marketplace.fr' },
        { name: '01 23 45 67 89', href: 'tel:0123456789' },
        { name: '123 Avenue du Commerce, Paris', href: '#' }
      ]
    }
  ];

  return (
    <motion.footer 
      className="bg-gray-900 text-white pt-16 pb-8"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={footerVariants}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Logo et description */}
          <motion.div className="lg:col-span-2" variants={itemVariants}>
            <motion.h2 
              className="text-2xl font-bold mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-[var(--primary-color)]">Market</span>
              <span className="text-[var(--secondary-color)]">Place</span>
            </motion.h2>
            <p className="text-gray-300 mb-6">
              La première marketplace multi-vendeurs en France. Nous connectons les vendeurs
              et les acheteurs pour une expérience d'achat unique et personnalisée.
            </p>
            <div className="flex space-x-4">
              <motion.a 
                href="#" 
                className="bg-gray-800 hover:bg-[var(--primary-color)] w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                whileHover={{ scale: 1.1, backgroundColor: "#E60023" }}
              >
                <FaFacebookF />
              </motion.a>
              <motion.a 
                href="#" 
                className="bg-gray-800 hover:bg-[var(--primary-color)] w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                whileHover={{ scale: 1.1, backgroundColor: "#E60023" }}
              >
                <FaTwitter />
              </motion.a>
              <motion.a 
                href="#" 
                className="bg-gray-800 hover:bg-[var(--primary-color)] w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                whileHover={{ scale: 1.1, backgroundColor: "#E60023" }}
              >
                <FaInstagram />
              </motion.a>
              <motion.a 
                href="#" 
                className="bg-gray-800 hover:bg-[var(--primary-color)] w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                whileHover={{ scale: 1.1, backgroundColor: "#E60023" }}
              >
                <FaLinkedinIn />
              </motion.a>
            </div>
          </motion.div>

          {/* Liens de navigation */}
          {footerLinks.map((column, i) => (
            <motion.div key={i} variants={itemVariants} custom={i}>
              <h3 className="text-lg font-semibold mb-4 text-white">{column.title}</h3>
              <ul className="space-y-2">
                {column.links.map((link, j) => (
                  <li key={j}>
                    <motion.a 
                      href={link.href} 
                      className="text-gray-400 hover:text-[var(--primary-color)] transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center"
          variants={itemVariants}
        >
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2025 MarketPlace. Tous droits réservés.
          </p>
          <div className="flex space-x-6">
            <motion.a 
              href="#" 
              className="text-gray-400 text-sm hover:text-[var(--primary-color)] transition-colors"
              whileHover={{ color: "#E60023" }}
            >
              Conditions générales
            </motion.a>
            <motion.a 
              href="#" 
              className="text-gray-400 text-sm hover:text-[var(--primary-color)] transition-colors"
              whileHover={{ color: "#E60023" }}
            >
              Politique de confidentialité
            </motion.a>
            <motion.a 
              href="#" 
              className="text-gray-400 text-sm hover:text-[var(--primary-color)] transition-colors"
              whileHover={{ color: "#E60023" }}
            >
              Cookies
            </motion.a>
          </div>
        </motion.div>

        <motion.div 
          className="text-center mt-8 text-sm text-gray-500"
          variants={itemVariants}
          whileHover={{ scale: 1.02 }}
        >
          Conçu avec <FaHeart className="inline text-[var(--primary-color)] mx-1" /> en France
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;

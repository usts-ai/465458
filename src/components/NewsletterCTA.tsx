import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane } from 'react-icons/fa';

const NewsletterCTA: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      // Dans une vraie application, nous enverrions ces données à un API
      // Réinitialisons le champ après 3 secondes
      setTimeout(() => {
        setEmail('');
        setIsSubmitted(false);
      }, 3000);
    }
  };

  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        <motion.div 
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Restez informé</h2>
          <p className="text-gray-300 mb-8 text-lg">
            Abonnez-vous à notre newsletter pour recevoir en avant-première nos offres spéciales, 
            nouveaux produits et conseils de shopping personnalisés.
          </p>

          <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl shadow-xl">
            {!isSubmitted ? (
              <motion.form 
                onSubmit={handleSubmit}
                className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <input
                  type="email"
                  placeholder="Votre adresse email"
                  className="flex-grow py-3 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] text-gray-800"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <motion.button 
                  type="submit"
                  className="bg-[var(--primary-color)] hover:bg-[#d60020] py-3 px-6 rounded-lg font-medium flex items-center justify-center whitespace-nowrap"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>S'abonner</span>
                  <FaPaperPlane className="ml-2" />
                </motion.button>
              </motion.form>
            ) : (
              <motion.div 
                className="text-center py-3"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-3xl mb-2">🎉</div>
                <h3 className="text-xl font-semibold mb-1">Merci pour votre inscription!</h3>
                <p className="text-gray-300">Vous recevrez bientôt nos meilleures offres.</p>
              </motion.div>
            )}
            
            <div className="mt-6 text-gray-400 text-sm">
              En vous inscrivant, vous acceptez de recevoir nos emails marketing et confirmez avoir lu notre {' '}
              <a href="#" className="underline hover:text-white">politique de confidentialité</a>.
            </div>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-4 items-center opacity-70">
            <span className="text-sm text-gray-400">Ils nous font confiance :</span>
            {['Stripe', 'MasterCard', 'Visa', 'PayPal', 'Klarna'].map((partner, index) => (
              <motion.span 
                key={index} 
                className="text-lg font-semibold" 
                whileHover={{ scale: 1.1 }}
              >
                {partner}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterCTA;

import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiTwitter, FiLinkedin, FiCode, FiHeart } from 'react-icons/fi';

const Footer: React.FC = () => {
  const socialLinks = [
    { icon: FiGithub, href: '#' },
    { icon: FiTwitter, href: '#' },
    { icon: FiLinkedin, href: '#' },
  ];

  const footerLinks = [
    { text: 'Politique de confidentialité', href: '#' },
    { text: 'Conditions d\'utilisation', href: '#' },
    { text: 'Statut du service', href: '#' },
    { text: 'Contact', href: '#' },
  ];

  return (
    <motion.footer
      className="w-full bg-white shadow-lg border-t border-gray-100 py-8 mt-16"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                DevOps
              </span>
              <span className="text-xl font-bold text-gray-700">Dashboard</span>
            </div>
            <p className="text-gray-600 text-sm">
              Une solution complète pour la gestion des déploiements, migrations et analyses de votre infrastructure.
            </p>
            <div className="flex items-center space-x-3 mt-4">
              {socialLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    key={index}
                    href={link.href}
                    className="h-8 w-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-700 hover:bg-blue-500 hover:text-white transition-colors"
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Icon size={18} />
                  </motion.a>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="text-gray-800 font-medium mb-4">Services</h4>
            <ul className="space-y-2">
              {['Déploiement CI/CD', 'Migrations de Base de Données', 'Sécurisation API', 'Monitoring'].map((item, index) => (
                <motion.li key={index} whileHover={{ x: 3 }}>
                  <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gray-800 font-medium mb-4">Ressources</h4>
            <ul className="space-y-2">
              {['Documentation', 'API Reference', 'Tutoriels', 'Blog Tech'].map((item, index) => (
                <motion.li key={index} whileHover={{ x: 3 }}>
                  <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gray-800 font-medium mb-4">Newsletter</h4>
            <p className="text-gray-600 text-sm mb-3">
              Restez informé des dernières nouveautés et mises à jour.
            </p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Votre email" 
                className="flex-1 py-2 px-3 bg-gray-100 text-sm rounded-l-lg focus:outline-none border border-gray-200 focus:border-blue-300"
              />
              <motion.button 
                className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 text-sm rounded-r-lg transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                S'abonner
              </motion.button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-600 text-sm mb-4 md:mb-0">
            © 2025 DevOpsDashboard. Tous droits réservés.
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-2 justify-center">
            {footerLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                className="text-gray-600 hover:text-blue-600 transition-colors text-sm"
                whileHover={{ y: -2 }}
              >
                {link.text}
              </motion.a>
            ))}
          </div>
        </div>
        
        <div className="flex justify-center items-center mt-6 text-gray-500 text-xs">
          <FiCode className="mr-1" />
          <span>Construit avec</span>
          <FiHeart className="mx-1 text-red-500" />
          <span>en utilisant React et TypeScript</span>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;

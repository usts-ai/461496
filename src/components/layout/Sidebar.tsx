import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiHome, FiBarChart2, FiUsers, FiSettings, FiDatabase,
  FiLayers, FiCheckSquare, FiGitBranch, FiMonitor, FiShield
} from 'react-icons/fi';

interface SidebarProps {
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  const menuItems = [
    { icon: FiHome, text: 'Tableau de bord', active: true },
    { icon: FiBarChart2, text: 'Analytiques' },
    { icon: FiLayers, text: 'Projets' },
    { icon: FiDatabase, text: 'Base de données' },
    { icon: FiGitBranch, text: 'Déploiements' },
    { icon: FiMonitor, text: 'Monitoring' },
    { icon: FiCheckSquare, text: 'Tests' },
    { icon: FiUsers, text: 'Équipe' },
    { icon: FiShield, text: 'Sécurité' },
    { icon: FiSettings, text: 'Paramètres' }
  ];
  
  return (
    <motion.aside
      className={`fixed left-0 top-0 h-full bg-white shadow-lg z-30 pt-16 transition-all duration-300 ${
        isOpen ? 'w-64' : 'w-0 lg:w-20'
      } overflow-hidden`}
      initial={{ x: -100 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="h-full flex flex-col justify-between py-6">
        <div className="px-4">
          <ul className="space-y-2">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              
              return (
                <motion.li
                  key={index}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <a 
                    href="#" 
                    className={`flex items-center py-3 px-4 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors ${
                      item.active ? 'bg-blue-50 text-blue-600 font-medium' : ''
                    }`}
                  >
                    <Icon size={20} className={`min-w-[20px] ${isOpen ? 'mr-3' : 'mx-auto'}`} />
                    {isOpen && <span>{item.text}</span>}
                  </a>
                </motion.li>
              );
            })}
          </ul>
        </div>
        
        <div className="px-4">
          <div className={`px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-lg text-white shadow-lg ${
            !isOpen && 'flex justify-center'
          }`}>
            {isOpen ? (
              <>
                <h4 className="font-medium">État du système</h4>
                <div className="flex items-center mt-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
                  <p className="text-sm">Tous les systèmes opérationnels</p>
                </div>
              </>
            ) : (
              <div className="flex justify-center">
                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;

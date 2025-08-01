import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiBell, FiMenu, FiX } from 'react-icons/fi';

interface HeaderProps {
  toggleSidebar: () => void;
  isSidebarOpen: boolean;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar, isSidebarOpen }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [notifications, setNotifications] = useState(3);
  
  // Effet de scroll pour le header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <motion.header 
      className={`fixed top-0 left-0 right-0 z-20 px-4 md:px-6 py-3 transition-all duration-300 flex items-center justify-between ${
        isScrolled ? 'bg-white shadow-md' : 'bg-white/80 backdrop-blur-md'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="flex items-center">
        <motion.button
          className="lg:hidden flex items-center justify-center h-10 w-10 rounded-full hover:bg-gray-100 focus:outline-none"
          onClick={toggleSidebar}
          whileTap={{ scale: 0.9 }}
        >
          {isSidebarOpen ? <FiX size={20} /> : <FiMenu size={20} />}
        </motion.button>
        
        <div className="ml-4">
          <motion.div 
            className="flex items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              DevOps
            </span>
            <span className="text-2xl font-bold text-gray-700">Dashboard</span>
          </motion.div>
        </div>
      </div>
      
      <div className="hidden md:flex items-center relative bg-gray-100 rounded-full px-4 py-2 flex-grow mx-8 max-w-xl">
        <FiSearch className="text-gray-500 mr-2" />
        <input 
          type="text" 
          placeholder="Rechercher..." 
          className="bg-transparent focus:outline-none w-full text-sm placeholder:text-gray-400"
        />
      </div>
      
      <div className="flex items-center space-x-4">
        <motion.div 
          className="relative"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <button className="flex items-center justify-center h-10 w-10 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors focus:outline-none relative">
            <FiBell size={18} />
            {notifications > 0 && (
              <motion.span 
                className="absolute top-0 right-0 h-5 w-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 10 }}
              >
                {notifications}
              </motion.span>
            )}
          </button>
        </motion.div>
        
        <motion.div 
          className="relative"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <button className="flex items-center space-x-3 focus:outline-none">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-blue-500 shadow-md">
              <img 
                src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden md:block text-left">
              <h4 className="text-sm font-medium text-gray-800">Thomas Laurent</h4>
              <p className="text-xs text-gray-500">Administrateur</p>
            </div>
          </button>
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Header;

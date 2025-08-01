import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowUp, FiArrowDown } from 'react-icons/fi';

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  description: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, trend, description }) => {
  return (
    <motion.div 
      className="bg-white rounded-lg shadow-lg p-6 relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5, boxShadow: '0 10px 20px rgba(0, 0, 0, 0.1)' }}
    >
      <div className="absolute top-0 right-0 h-full w-1 bg-gradient-to-b from-blue-500 to-indigo-600" />
      
      <h3 className="text-gray-500 font-medium text-sm mb-1">{title}</h3>
      <div className="flex items-baseline">
        <p className="text-2xl font-bold text-gray-800">{value}</p>
        <span className={`ml-2 px-2 py-0.5 rounded-full text-xs font-medium flex items-center ${
          trend === 'up' ? 'text-green-600 bg-green-100' : 'text-red-600 bg-red-100'
        }`}>
          {trend === 'up' ? <FiArrowUp className="mr-1" /> : <FiArrowDown className="mr-1" />}
          {change}
        </span>
      </div>
      <p className="text-gray-500 text-xs mt-1">{description}</p>
      
      <div className="absolute -bottom-2 -right-2 opacity-10">
        <motion.div 
          className="text-[80px]"
          animate={{ rotate: trend === 'up' ? 45 : -45 }}
          transition={{ duration: 0.5 }}
        >
          {trend === 'up' ? '↗' : '↘'}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default StatCard;

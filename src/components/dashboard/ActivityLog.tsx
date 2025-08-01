import React from 'react';
import { motion } from 'framer-motion';
import { FiActivity, FiCodepen, FiDatabase, FiLock, FiCheckCircle } from 'react-icons/fi';

interface Activity {
  id: number;
  user: string;
  action: string;
  timestamp: string;
  type: string;
}

interface ActivityLogProps {
  activities: Activity[];
}

const ActivityLog: React.FC<ActivityLogProps> = ({ activities }) => {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'deployment':
        return <FiCodepen className="text-blue-500" />;
      case 'database':
        return <FiDatabase className="text-green-500" />;
      case 'security':
        return <FiLock className="text-purple-500" />;
      case 'test':
        return <FiCheckCircle className="text-green-500" />;
      default:
        return <FiActivity className="text-orange-500" />;
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const item = {
    hidden: { opacity: 0, x: -10 },
    show: { opacity: 1, x: 0 }
  };

  return (
    <motion.div
      className="bg-white rounded-lg shadow-lg p-6 h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
    >
      <h3 className="text-lg font-semibold text-gray-800 mb-5">Activités Récentes</h3>
      
      <motion.div 
        className="space-y-4"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {activities.map((activity) => (
          <motion.div 
            key={activity.id}
            className="flex items-start space-x-3 border-b border-gray-100 pb-3 last:border-0"
            variants={item}
            whileHover={{ backgroundColor: 'rgba(243, 244, 246, 0.5)', borderRadius: '0.375rem' }}
          >
            <div className="p-2 bg-gray-100 rounded-full">
              {getActivityIcon(activity.type)}
            </div>
            
            <div>
              <p className="font-medium text-gray-800">{activity.action}</p>
              <div className="flex items-center mt-1 text-xs text-gray-500">
                <span>{activity.user}</span>
                <span className="mx-1.5">•</span>
                <span>{activity.timestamp}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default ActivityLog;

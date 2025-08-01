import React from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiFlag } from 'react-icons/fi';

interface Task {
  id: number;
  title: string;
  dueDate: string;
  priority: string;
  assignee: string;
}

interface UpcomingTasksProps {
  tasks: Task[];
}

const UpcomingTasks: React.FC<UpcomingTasksProps> = ({ tasks }) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'haute':
        return 'bg-red-100 text-red-700';
      case 'moyenne':
        return 'bg-yellow-100 text-yellow-700';
      case 'basse':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      className="bg-white rounded-lg shadow-lg p-6 h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
    >
      <h3 className="text-lg font-semibold text-gray-800 mb-5">Tâches à Venir</h3>
      
      <motion.div 
        className="space-y-4"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {tasks.map((task) => (
          <motion.div 
            key={task.id}
            className="bg-gray-50 rounded-lg p-4 border-l-4 border-blue-500 hover:shadow-md transition-all duration-200"
            variants={item}
            whileHover={{ x: 5 }}
          >
            <h4 className="font-medium text-gray-800 mb-2">{task.title}</h4>
            
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center">
                <FiCalendar className="text-gray-400 mr-1" />
                <span className="text-gray-600">{task.dueDate}</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                  <FiFlag className="inline mr-1" />
                  {task.priority}
                </span>
                
                <div className="flex items-center">
                  <span className="text-gray-600">{task.assignee}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default UpcomingTasks;

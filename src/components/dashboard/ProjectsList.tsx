import React from 'react';
import { motion } from 'framer-motion';

interface Project {
  id: number;
  name: string;
  progress: number;
  status: string;
}

interface ProjectsListProps {
  projects: Project[];
}

const ProjectsList: React.FC<ProjectsListProps> = ({ projects }) => {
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
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const getProgressColor = (progress: number) => {
    if (progress < 30) return 'from-red-500 to-red-400';
    if (progress < 70) return 'from-yellow-500 to-yellow-400';
    return 'from-green-500 to-green-400';
  };

  return (
    <motion.div
      className="bg-white rounded-lg shadow-lg p-6 h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <h3 className="text-lg font-semibold text-gray-800 mb-5">Projets en Cours</h3>
      
      <motion.div 
        className="space-y-4"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {projects.map((project) => (
          <motion.div 
            key={project.id}
            className="border border-gray-100 rounded-lg p-4 hover:bg-gray-50 transition-colors"
            variants={item}
            whileHover={{ x: 5 }}
          >
            <div className="flex justify-between items-center mb-2">
              <h4 className="font-medium text-gray-800">{project.name}</h4>
              <span className="text-sm px-2 py-1 bg-blue-100 text-blue-800 rounded-full">
                {project.status}
              </span>
            </div>
            
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
              <motion.div 
                className={`h-full bg-gradient-to-r ${getProgressColor(project.progress)}`}
                initial={{ width: 0 }}
                animate={{ width: `${project.progress}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </div>
            
            <div className="flex justify-between mt-1">
              <span className="text-xs text-gray-500">Progression</span>
              <span className="text-xs font-medium">{project.progress}%</span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default ProjectsList;

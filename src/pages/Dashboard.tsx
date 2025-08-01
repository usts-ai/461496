import React from 'react';
import { motion } from 'framer-motion';
import StatCard from '../components/ui/StatCard';
import PerformanceChart from '../components/ui/PerformanceChart';
import ProjectsList from '../components/dashboard/ProjectsList';
import ActivityLog from '../components/dashboard/ActivityLog';
import TeamMembers from '../components/dashboard/TeamMembers';
import UpcomingTasks from '../components/dashboard/UpcomingTasks';
import { 
  statsCards, 
  performanceData, 
  projectsData, 
  activityLog, 
  teamMembers, 
  upcomingTasks 
} from '../data/mockData';

const Dashboard: React.FC = () => {
  return (
    <motion.div 
      className="flex-1 p-4 md:p-6 lg:p-8 pt-20 md:ml-20 lg:ml-64"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mb-8">
        <motion.h1 
          className="text-2xl md:text-3xl font-bold text-gray-800"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          Tableau de bord
        </motion.h1>
        <motion.p 
          className="text-gray-500"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Bienvenue, Thomas. Voici l'état actuel de votre environnement.
        </motion.p>
      </div>
      
      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsCards.map((card, index) => (
          <StatCard
            key={index}
            title={card.title}
            value={card.value}
            change={card.change}
            trend={card.trend as 'up' | 'down'}
            description={card.description}
          />
        ))}
      </div>
      
      {/* Graphique de performance */}
      <div className="mb-8">
        <PerformanceChart data={performanceData} />
      </div>
      
      {/* Section 3 colonnes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-1">
          <ProjectsList projects={projectsData} />
        </div>
        <div className="lg:col-span-1">
          <ActivityLog activities={activityLog} />
        </div>
        <div className="lg:col-span-1">
          <UpcomingTasks tasks={upcomingTasks} />
        </div>
      </div>
      
      {/* Section membres d'équipe */}
      <div className="mb-8">
        <TeamMembers members={teamMembers} />
      </div>
      
      {/* Section ressources rapides */}
      <motion.div 
        className="bg-white rounded-lg shadow-lg p-6 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.5 }}
      >
        <h3 className="text-lg font-semibold text-gray-800 mb-5">Ressources Rapides</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { title: 'Documentation', icon: '📚', color: 'bg-blue-500' },
            { title: 'Rapports', icon: '📊', color: 'bg-green-500' },
            { title: 'API Reference', icon: '🔌', color: 'bg-purple-500' },
            { title: 'Logs Système', icon: '🔍', color: 'bg-yellow-500' },
            { title: 'Configurations', icon: '⚙️', color: 'bg-pink-500' },
            { title: 'Support', icon: '🛟', color: 'bg-indigo-500' }
          ].map((resource, index) => (
            <motion.a
              key={index}
              href="#"
              className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow flex flex-col items-center justify-center text-center h-32"
              whileHover={{ y: -5, boxShadow: '0 10px 20px rgba(0, 0, 0, 0.1)' }}
              whileTap={{ scale: 0.98 }}
            >
              <div className={`w-12 h-12 ${resource.color} text-white rounded-full flex items-center justify-center mb-3 text-xl`}>
                {resource.icon}
              </div>
              <h4 className="font-medium text-gray-800">{resource.title}</h4>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;

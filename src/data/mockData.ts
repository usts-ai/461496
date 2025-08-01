export const projectsData = [
  { 
    id: 1, 
    name: "Interface SPA", 
    progress: 68, 
    status: "En cours"
  },
  { 
    id: 2, 
    name: "Migration Base de Données", 
    progress: 92, 
    status: "En cours"
  },
  { 
    id: 3, 
    name: "Pipeline CI/CD", 
    progress: 45, 
    status: "En cours"
  },
  { 
    id: 4, 
    name: "API GraphQL", 
    progress: 80, 
    status: "En cours"
  }
];

export const performanceData = {
  labels: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin'],
  datasets: {
    deployments: [18, 25, 22, 30, 28, 35],
    tickets: [12, 19, 15, 10, 8, 5],
    uptime: [99.8, 99.9, 99.7, 99.8, 99.9, 99.95]
  }
};

export const activityLog = [
  { 
    id: 1, 
    user: "Julien Dubois", 
    action: "Déploiement API v2.4.5", 
    timestamp: "Aujourd'hui, 14:32", 
    type: "deployment" 
  },
  { 
    id: 2, 
    user: "Marie Lefèvre", 
    action: "Mise à jour schéma GraphQL", 
    timestamp: "Aujourd'hui, 11:15", 
    type: "update" 
  },
  { 
    id: 3, 
    user: "Thomas Bernard", 
    action: "Migration BDD complétée", 
    timestamp: "Hier, 18:45", 
    type: "database" 
  },
  { 
    id: 4, 
    user: "Camille Petit", 
    action: "Nouvelle intégration JWT", 
    timestamp: "Hier, 15:20", 
    type: "security" 
  },
  { 
    id: 5, 
    user: "Lucas Martin", 
    action: "Test pipeline CI réussi", 
    timestamp: "02/08, 09:12", 
    type: "test" 
  }
];

export const statsCards = [
  {
    title: "Déploiements",
    value: "182",
    change: "+12%",
    trend: "up",
    description: "Ce mois"
  },
  {
    title: "Temps de Réponse",
    value: "86ms",
    change: "-23%",
    trend: "down",
    description: "Moyenne"
  },
  {
    title: "Disponibilité",
    value: "99.9%",
    change: "+0.2%",
    trend: "up",
    description: "Dernier mois"
  },
  {
    title: "Tickets",
    value: "5",
    change: "-8",
    trend: "down",
    description: "En attente"
  }
];

export const teamMembers = [
  {
    id: 1,
    name: "Sophie Dupont",
    role: "Lead Dev Frontend",
    avatar: "https://images.pexels.com/photos/2613260/pexels-photo-2613260.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
  },
  {
    id: 2,
    name: "Alexandre Leroy",
    role: "Architecte Backend",
    avatar: "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
  },
  {
    id: 3,
    name: "Emilie Roux",
    role: "DevOps",
    avatar: "https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
  },
  {
    id: 4,
    name: "Nicolas Mercier",
    role: "DBA",
    avatar: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
  }
];

export const upcomingTasks = [
  {
    id: 1,
    title: "Mise en place JWT",
    dueDate: "05/08",
    priority: "haute",
    assignee: "Sophie Dupont"
  },
  {
    id: 2,
    title: "Tests d'intégration API",
    dueDate: "08/08",
    priority: "moyenne",
    assignee: "Alexandre Leroy"
  },
  {
    id: 3,
    title: "Migration PostgreSQL",
    dueDate: "12/08",
    priority: "haute",
    assignee: "Nicolas Mercier"
  },
  {
    id: 4,
    title: "Configuration Docker",
    dueDate: "10/08",
    priority: "basse",
    assignee: "Emilie Roux"
  }
];

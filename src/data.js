export const projectCategories = ['Cloud', 'Backend', 'Full stack', 'Web apps'];

export const projects = [
  {
    title: 'HP Anyware for Windows 365',
    categories: ['Cloud', 'Full stack'],
    tags: ['Azure', 'Node.js', 'React', 'Docker', 'Redis', 'Express', 'MongoDB', 'Redux'],
    image: 'hp_anyware.png',
    description: "Developed with Microsoft to enable remote work and cloud PC management through HP’s cloud-native platform.",
    details: ['End-to-end API development', 'Scalable backend services', 'Cloud automation and workload orchestration', 'Integrated logging and monitoring', 'Collaborative Agile development'],
    link: 'https://reinvent.hp.com/Anyware-for-windows365',
    linkLabel: 'Visit HP Anyware'
  },
  {
    title: 'E-Commerce Platform',
    categories: ['Full stack'],
    tags: ['Java', 'Spring Boot', 'React', 'MySQL', 'AWS', 'JWT', 'Docker'],
    image: 'e_commerce.png',
    description: 'A full-stack shopping platform with secure authentication, product browsing, cart management, and order processing.',
    details: ['Secure RESTful APIs', 'Responsive frontend with state management', 'Product browsing, cart management, and ordering', 'Admin panel for content management', 'JWT authentication and Docker deployment'],
    link: 'https://github.com/QI-D/ecommerce-frontend'
  },
  {
    title: 'Inventory Management System',
    categories: ['Backend'],
    tags: ['Python', 'Kafka', 'React', 'AWS', 'Docker', 'Connexion', 'MySQL', 'OpenAPI'],
    image: 'inventory.png',
    description: 'A backend-focused inventory system that tracks supply chain availability through event-driven services, with a lightweight React frontend.',
    details: ['Microservices architecture', 'Event-driven architecture', 'Inventory intake and tracking', 'Revenue reporting and analytics', 'AWS deployment with Docker when needed'],
    link: 'https://github.com/QI-D/Inventory_Management_System'
  },
  {
    title: 'Mini Casino',
    categories: ['Full stack'],
    tags: ['Java', 'Spring Boot', 'React', 'Redux', 'MySQL', 'JWT', 'Docker'],
    image: 'mini_casino.png',
    description: 'A full-stack casino game simulator with player accounts, balances, betting, and game statistics.',
    details: ['Player authentication and registration', 'Game management', 'Deposit and balance management', 'Betting and game outcomes', 'Dockerized deployment'],
    link: 'https://github.com/QI-D/mini-casino-frontend'
  },
  {
    title: 'Smart Roster Scheduler',
    categories: ['Web apps'],
    tags: ['Python', 'Flask', 'MySQL', 'jQuery'],
    image: 'scheduler.jpg',
    description: "A scheduling tool developed with subject matter experts from BC Women’s Hospital to simplify shift assignments.",
    details: ['User authentication and authorization', 'Shift assignment automation', 'Conflict detection and alerts', 'Database management', 'Test-driven development and Agile methodology'],
    link: 'https://github.com/QI-D/SMART-roster'
  },
  {
    title: 'Social Reminder',
    categories: ['Web apps'],
    tags: ['Node.js', 'Express', 'EJS', 'MongoDB'],
    image: 'reminder_app.jpg',
    description: 'A social reminder app for connecting with friends, sharing activities, and managing reminders.',
    details: ['MVC architecture', 'User authentication and authorization', 'Friend system', 'Reminder creation and modification', 'Real-time updates'],
    link: 'https://github.com/QI-D/Reminder-App-Project'
  }
];

export const skills = [
  { title: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'Java'] },
  { title: 'Frontend & backend', items: ['React', 'Redux', 'Node.js', 'Express', 'Flask', 'Django', 'Spring Boot', 'HTML / CSS'] },
  { title: 'Cloud platforms', items: ['AWS', 'Microsoft Azure', 'Google Cloud'] },
  { title: 'Databases & storage', items: ['MySQL', 'PostgreSQL', 'Firebase', 'MongoDB', 'Redis'] },
  { title: 'Infrastructure & DevOps', items: ['Terraform', 'Ansible', 'Docker', 'Kubernetes', 'Git', 'GitHub Actions', 'Jenkins', 'TeamCity'] },
  { title: 'Systems & quality', items: ['Linux', 'VMs', 'Command line', 'Bash', 'Shell scripting', 'Vi', 'HTTP', 'TCP/IP', 'REST', 'Unit testing', 'Integration testing', 'TDD', 'Load testing'] }
];

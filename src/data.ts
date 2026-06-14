import { 
  MenuItem, 
  SkillCategory, 
  ExperienceItem, 
  ProjectItem, 
  CertificationItem, 
  AchievementItem 
} from './types';

export const NAVIGATION_ITEMS: MenuItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'contact', label: 'Contact', href: '#contact' }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Languages',
    skills: [
      { name: 'JavaScript (ES6+)', level: 95, iconName: 'Code2' },
      { name: 'PHP', level: 90, iconName: 'Code2' },
      { name: 'Python', level: 85, iconName: 'Code2' },
      { name: 'Java', level: 80, iconName: 'Code2' },
      { name: 'HTML5 / CSS3', level: 98, iconName: 'Cpu' }
    ]
  },
  {
    title: 'Frontend Architecture',
    skills: [
      { name: 'React.js', level: 95, iconName: 'Layers' },
      { name: 'React Native', level: 92, iconName: 'Smartphone' },
      { name: 'TypeScript', level: 92, iconName: 'Code2' },
      { name: 'Tailwind CSS', level: 96, iconName: 'Palette' },
      { name: 'Responsive UI/UX Design', level: 95, iconName: 'Eye' }
    ]
  },
  {
    title: 'Backend & Services',
    skills: [
      { name: 'Node.js', level: 92, iconName: 'Server' },
      { name: 'Express.js', level: 92, iconName: 'Terminal' },
      { name: 'Laravel', level: 90, iconName: 'LayoutGrid' },
      { name: 'RESTful API Development', level: 94, iconName: 'Hash' },
      { name: 'MVC Architecture', level: 91, iconName: 'Database' }
    ]
  },
  {
    title: 'Database Systems',
    skills: [
      { name: 'MongoDB', level: 91, iconName: 'Database' },
      { name: 'MySQL', level: 90, iconName: 'HardDrive' },
      { name: 'SQL Query Optimization', level: 92, iconName: 'Cpu' },
      { name: 'RDBMS Design', level: 89, iconName: 'Layers' }
    ]
  },
  {
    title: 'Tools & DevOps',
    skills: [
      { name: 'Git / GitHub', level: 94, iconName: 'Github' },
      { name: 'Postman', level: 92, iconName: 'Send' },
      { name: 'Jira', level: 88, iconName: 'Calendar' },
      { name: 'Manual Testing', level: 90, iconName: 'ClipboardCheck' },
      { name: 'XAMPP', level: 85, iconName: 'Server' },
      { name: 'API testing / Unit Testing', level: 90, iconName: 'Settings' }
    ]
  },
  {
    title: 'AI Workflows & SDKs',
    skills: [
      { name: 'Windsurf / Trae', level: 97, iconName: 'Sparkles' },
      { name: 'Claude AI / Cursor', level: 96, iconName: 'Bot' },
      { name: 'Google AI Studio', level: 95, iconName: 'BrainCircuit' },
      { name: 'Google Stitch / Lovable', level: 93, iconName: 'Bot' }
    ]
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-1',
    company: 'Vertipride Solution Pvt Ltd',
    role: 'Software Developer',
    period: 'Jun 2025 – Present',
    responsibilities: [
      'Architect and deliver scalable, responsive web applications using the MERN Stack (MongoDB, Express.js, React.js, Node.js) and Laravel framework, serving 500+ concurrent users.',
      'Design, develop, and maintain enterprise-grade RESTful APIs consumed by internal dashboards and third-party integrations, reducing API response latency by 30%.',
      'Implement robust authentication and authorization systems using JWT and Role-Based Access Control (RBAC), eliminating unauthorized access incidents across all production applications.'
    ],
    skillsUsed: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Laravel', 'RESTful APIs', 'JWT', 'RBAC']
  },
  {
    id: 'exp-2',
    company: 'DRGIT&R',
    role: 'Web Developer Intern',
    period: 'Mar 2024 – May 2025',
    responsibilities: [
      'Designed, developed, and maintained the institutional web portal serving 1,000+ students and faculty members, improving system uptime and daily active engagement.',
      'Contributed to full-stack feature development (frontend and backend) using modern web technologies, delivering 10+ new modules across two academic semesters.',
      'Improved website responsiveness, load performance, and cross-browser compatibility, resulting in a measurable increase in engagement.'
    ],
    skillsUsed: ['PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS3', 'Web Portal Design', 'Performance Tuning']
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'HYPE Shoe Inventory & Store Management System',
    category: 'MERN Stack Enterprise System',
    description: 'A full-stack, multi-store inventory and retail management platform designed to process high-throughput transactions, manage catalog inventories, and support real-time stock synchronization.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'JWT'],
    highlights: [
      'Engineered a multi-store retail panel processing 1,000+ daily transactions across catalogs, tracking, billing, and sales reporting modules.',
      'Designed and implemented a suite of RESTful APIs supporting real-time inventory synchronization across multiple store locations.',
      'Built an analytics-rich admin dashboard with store performance KPIs, low-stock alerts, and sales trend graphs, reducing reporting time by 60%.',
      'Integrated JWT-based authentication and granular RBAC, ensuring secure, role-segmented access.'
    ],
    achievements: 'Optimized MongoDB aggregation pipelines and indexing strategies, improving dashboard query performance by 45% under production load.',
    imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1200&auto=format&fit=crop',
    githubUrl: 'https://github.com/Mukesh-coder',
    liveUrl: '#'
  },
  {
    id: 'proj-2',
    title: 'HYPE Mobile Application',
    category: 'Cross-Platform Mobile App',
    description: 'A feature-rich iOS & Android mobile companion developed using React Native, providing real-time store monitoring and product data accessibility.',
    stack: ['React Native', 'Node.js', 'Express.js', 'MongoDB', 'Push Notifications', 'Atomic Design'],
    highlights: [
      'Delivered full feature parity with the web store, maintaining a 4.5+ star UX rating on release.',
      'Integrated RESTful backend APIs for real-time inventory updates and order management, reducing stock discrepancy incidents by 35%.',
      'Built reusable, responsive UI components following atomic design principles, reducing development time by 40% for subsequent features.',
      'Implemented push notification triggers for low-stock alerts and order status updates.'
    ],
    achievements: 'Conducted systematic testing and debugging cycles, achieving 98% crash-free sessions on both Android and iOS platforms.',
    imageUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop',
    githubUrl: 'https://github.com/Mukesh-coder',
    liveUrl: '#'
  },
  {
    id: 'proj-3',
    title: 'MSXPortal — Academy ERP System',
    category: 'Enterprise Academic Web App',
    description: 'A comprehensive institutional ERP solution handling student courses, class schedules, attendance verification, and academic fee calculation ledger blocks.',
    stack: ['Laravel', 'MySQL', 'Bootstrap', 'jQuery', 'AJAX', 'RBAC'],
    highlights: [
      'Developed a comprehensive ERP solution encompassing course management, student enrollment tracking, attendance, and fee management for 500+ students.',
      'Implemented a multi-tier RBAC system (Super Admin, Faculty, Student) enforcing strict data access policies across all ERP modules.',
      'Built responsive admin and student-facing panels in Laravel Blade, automating academic workflows and reducing manual administrative effort by 70%.'
    ],
    achievements: 'Designed and normalized a MySQL relational database schema, and optimized complex multi-join queries, reducing report generation time by 50%.',
    imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1200&auto=format&fit=crop',
    githubUrl: 'https://github.com/Mukesh-coder',
    liveUrl: '#'
  },
  {
    id: 'proj-4',
    title: 'VideoMeet — Enterprise Video Conferencing',
    category: 'Real-Time WebRTC Video Platform',
    description: 'A low-latency, multi-party video conferencing application designed to facilitate real-time peer-to-peer visual communication and presentation layers.',
    stack: ['React.js', 'Node.js', 'WebRTC', 'Socket.io', 'WebSocket', 'Session Management'],
    highlights: [
      'Developed a real-time multi-user video conferencing platform supporting concurrent multi-party sessions with low-latency audio/video communication.',
      'Integrated secure session management and user authentication, ensuring private, authenticated meeting rooms with end-to-end session integrity.',
      'Designed a responsive meeting management dashboard with controls for participant management, screen sharing, and session recording.'
    ],
    achievements: 'Optimized backend API integrations and implemented WebSocket-based real-time communication, achieving sub-200ms latency for core interactions.',
    imageUrl: 'https://images.unsplash.com/photo-1616469829941-c7200edec809?q=80&w=1200&auto=format&fit=crop',
    githubUrl: 'https://github.com/Mukesh-coder',
    liveUrl: '#'
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-1',
    title: 'Microsoft Azure Fundamentals (AZ-900)',
    issuer: 'Microsoft',
    badgeAccent: 'cyan',
    date: '2024'
  },
  {
    id: 'cert-2',
    title: 'Advanced Software Engineering',
    issuer: 'Walmart Global Tech',
    badgeAccent: 'purple',
    date: '2024'
  },
  {
    id: 'cert-3',
    title: 'React Development',
    issuer: 'Great Learning',
    badgeAccent: 'rose',
    date: '2023'
  },
  {
    id: 'cert-4',
    title: 'Flipkart Grid 2.0 Participant',
    issuer: 'Flipkart',
    badgeAccent: 'cyan',
    date: '2024'
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    value: '4',
    suffix: '+',
    label: 'Enterprise Apps Deployed',
    subText: 'Engineered web, mobile, and system ERP platforms independently with zero critical bugs.'
  },
  {
    value: '1000',
    suffix: '+',
    label: 'Users Served Daily',
    subText: 'Facilitating active daily portal engagements and concurrent enterprise user actions.'
  },
  {
    value: '98',
    suffix: '%',
    label: 'Crash-Free Active Sessions',
    subText: 'Ensured on React Native apps via careful memory profiling and lifecycle handling.'
  },
  {
    value: '30',
    suffix: '%',
    label: 'API Overhead Reduced',
    subText: 'Achieved by design of RESTful schemas, response compressions, and query tuning.'
  }
];

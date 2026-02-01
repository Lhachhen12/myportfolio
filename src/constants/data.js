/**
 * ============================================================
 * PORTFOLIO DATA — Lhachhen Wanjyu Lama
 * ============================================================
 */

export const portfolioData = {
  personalInfo: {
    name: 'Lhachhen wangjyu Lama',
    role: 'Front-End Developer',
    intro:
      'A passionate BSC CSIT student with expertise in full-stack web development and computer networking. Dedicated to creating efficient, scalable solutions with modern technologies.',
    email: 'shreejanlama0@gmail.com',
    phone: '9701276020',
    location: 'Kathmandu, Nepal',
    github: 'https://github.com/Lhachhen12',
    linkedin: 'https://www.linkedin.com/in/lhachhen-lama/',
    resumeUrl: '/resume.pdf',
    experience: '1.6 Years Experience',
  },

  education: [
    {
      degree: 'BSC CSIT (Bachelor of Science in Computer Science and Information Technology)',
      university: 'St. Lawrence College (Tribhuvan University Affiliated)',
      duration: '2021 – 2026',
      // gpa: '3.4 / 4.0',
      highlights: [
        'Specialized in Software Development and Networking',
        'Active member of college coding club',
        'Participated in inter-college programming competitions',
        'Completed capstone project on e-commerce platform',
      ],
    },
    {
      degree: '+2 Science (Computer Science)',
      university: 'Saipal Academy, NEB',
      duration: '2018 – 2021',
      gpa: '3.31 / 4.0',
      highlights: [
        'Major in Computer Science',
        'Learnt programming fundamentals with C and C++',
        'Participated in science exhibitions',
        'Class representative for Computer Science',
      ],
    },
    {
      degree: 'School Level (SEE)',
      university: 'Shree Sansari Mai Secondary School, NEB',
      duration: '2008 – 2018',
      gpa: '3.25 / 4.0',
      highlights: [
        'Graduated with Frist Division',
        'Active in extracurricular activities',
        'School club member',
        'Represented school in district level competitions',
      ],
    },
  ],

  skills: {
    frontend: ['React', 'Next', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'],
    backend: ['Node.js', 'Express', 'Python', 'PHP', 'REST APIs', 'MySQL', 'MongoDB'],
    networking: ['CCNA Basics', 'Network Configuration', 'TCP/IP', 'Routing & Switching', 'Network Security'],
    tools: ['Git', 'GitHub', 'VS Code', 'Postman', 'Wireshark', 'Cisco Packet Tracer', 'Figma'],
    softSkills: ['Team Collaboration', 'Problem Solving', 'Communication', 'Time Management', 'Leadership', 'Adaptability'],
  },

  experience: [
    {
      role: 'Front-End Developer',
      organization: 'Nnine Solution Pvt. Ltd.',
      duration: '2023 – 2025',
      responsibilities: [
        'Developed and maintained full-stack web applications using React and Node.js',
        'Implemented network solutions and provided technical support',
        'Collaborated with clients to understand requirements and deliver solutions',
        'Managed database systems and performed regular backups',
        'Configured and maintained network infrastructure',
      ],
      technologies: ['React', 'Next', 'Node.js', 'Express', 'Mongo DB', 'Figma', 'Network Configuration'],
    },
  ],

  projects: [
  
    {
  title: 'Chawassa JholMomo - Restaurant Management System',
  description:
    'Frontend development for a restaurant management system, focusing on responsive landing page, intuitive dashboards, and real-time interactive UI for inventory, orders, and analytics.',
  role: 'Frontend Developer',
  techStack: ['React', 'REST API', 'CSS', 'Socket.io', 'React Hooks', 'Context API'],
  // github: 'https://github.com/lhachhen/jholmomo',
  // liveLink: 'https://jholmomo.vercel.app',
  screenshots: [
    {
      url: null,
      title: 'Landing Page UI',
      description: 'Designed a modern and responsive landing page to showcase restaurant services, menu highlights, and call-to-action sections.',
    },
    {
      url: null,
      title: 'Inventory Management UI',
      description: 'Interactive inventory dashboard with stock alerts, supplier forms, and purchase order UI components.',
    },
    {
      url: null,
      title: 'POS System Interface',
      description: 'Built responsive Point of Sale interface for quick order processing, table selection, and live billing updates.',
    },
    {
      url: null,
      title: 'Analytics Dashboard',
      description: 'Implemented dynamic charts and tables to display sales trends, popular items, and revenue analytics in real time.',
    },
  ],
},
    {
  title: 'Helicar Booking System',
  description:
    'Frontend development for a helicopter booking platform, focusing on responsive design, user-friendly booking interface, real-time updates, and seamless payment integration.',
  role: 'Frontend Developer',
  techStack: ['React', 'TypeScript', 'CSS', 'REST API', 'Google Maps API',],
  // github: 'https://github.com/lhachhen/helicar-booking',
  // liveLink: 'https://helicar-booking.vercel.app',
  screenshots: [
    {
      url: null,
      title: 'Booking Interface',
      description: 'Designed interactive booking UI showing available helicopters, routes, pricing, and calendar selection for smooth user experience.',
    },
    {
      url: null,
      title: 'Admin Dashboard UI',
      description: 'Built responsive admin dashboard for managing bookings, schedules, and customer interactions with real-time updates.',
    },
    {
      url: null,
      title: 'Real-time Tracking UI',
      description: 'Implemented live helicopter tracking interface using Google Maps API, showing location, route, and estimated arrival for users.',
    },
  ],
},
  ],

  certificates: [
    {
      title: 'CCNA: Introduction to Networks',
      issuer: 'Cisco Networking Academy',
      date: '2023',
      credentialUrl: '#',
      imageUrl: null,
      description:
        'Comprehensive introduction to networking concepts including IP addressing, subnetting, routing protocols, and network security fundamentals.',
    },
    {
      title: 'Full Stack Web Development',
      issuer: 'Udemy',
      date: '2022',
      credentialUrl: '#',
      imageUrl: null,
      description:
        'Complete web development course covering frontend (HTML, CSS, JavaScript, React) and backend (Node.js, Express, MongoDB) technologies.',
    },
    {
      title: 'Python Programming',
      issuer: 'Coursera - University of Michigan',
      date: '2022',
      credentialUrl: '#',
      imageUrl: null,
      description:
        'Comprehensive Python programming course covering data structures, algorithms, web scraping, and basic data analysis with pandas.',
    },
  ],

  blogs: [
    {
      title: 'Building Scalable APIs with Node.js and Express',
      category: 'Backend',
      readTime: '5 min read',
      summary:
        'Learn how to structure Express applications for scalability, covering middleware design, error handling, and connection pooling strategies.',
      slug: 'building-scalable-apis-nodejs',
      imageUrl: null,
      fullContent: 'Detailed guide on building production-ready APIs...',
    },
    {
      title: 'Network Security Fundamentals for Developers',
      category: 'Networking',
      readTime: '7 min read',
      summary:
        'Essential network security concepts every developer should know, from firewalls to encryption and secure communication protocols.',
      slug: 'network-security-fundamentals',
      imageUrl: null,
      fullContent: 'Comprehensive overview of network security...',
    },
    {
      title: 'React Hooks: Best Practices and Common Pitfalls',
      category: 'Frontend',
      readTime: '6 min read',
      summary:
        'Master React hooks with practical examples, common mistakes to avoid, and performance optimization techniques.',
      slug: 'react-hooks-best-practices',
      imageUrl: null,
      fullContent: 'In-depth guide to React hooks...',
    },
  ],
};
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
    resumeUrl: '/Lhachhen_CV.pdf',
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
      technologies: ['React', 'Next', 'Node.js', 'Express', 'Mongo DB', 'Figma', ],
    },
  ],

  projects: [
    {
      title: 'Chawassa JholMomo - Restaurant Management System',
      summary: 'Led frontend development for a comprehensive restaurant management platform. Built responsive interfaces for inventory management, POS system, and analytics dashboards with real-time updates using Socket.io. Created intuitive user flows for order processing, stock management, and sales tracking.',
      role: 'Frontend Developer',
      techStack: ['React', 'REST API', 'CSS', 'Socket.io', 'React Hooks', 'Context API'],
      // github: 'https://github.com/lhachhen/jholmomo',
      liveLink: 'https://www.chwassajholmomo.com/',
      // Just an array of image URLs - no titles/descriptions needed
      images: [
        '/jholmomo.jpg',
        '/jholmomo-login.jpg',
      ]
    },
    {
      title: 'Helicar Booking System',
      summary: 'Developed frontend for a helicopter booking platform with real-time scheduling and tracking. Integrated Google Maps API for live location visualization, built responsive booking interfaces with calendar integration, and implemented secure payment processing flows.',
      role: 'Frontend Developer',
      techStack: ['React', 'javaScript', 'CSS', 'REST API', 'Google Maps API'],
      // github: 'https://github.com/lhachhen/helicar-booking',
      liveLink: 'https://helicarbooking.com/',
      images: [
        '/helicar.jpg',
        '/helicar1.jpg',
      ]
    },
    {
      title: 'Nnine Solutions Training Platform',
      summary: 'Built comprehensive educational platform for online training courses. Designed responsive UI components and interactive learning modules with course management systems, student dashboards, and progress tracking interfaces.',
      role: 'Frontend Developer',
      techStack: ['React', 'Next.js', 'javaScript', 'Tailwind CSS', 'REST API'],
      // github: 'https://github.com/yourusername/nnine-training',
      liveLink: 'https://nnine.training/',
      images: [
        '/nnine.jpg',
        '/nnine1.jpg',
      ]
    },
  ],

certificates: [
  {
    title: 'Internet Resource Management',
    issuer: 'APNIC Academy',
    date: 'February 2026',
    credentialUrl: '#',
    imageUrl: '/Internet-Resource.jpg',
    description: 'Comprehensive course on managing internet resources including IP address allocation, autonomous system numbers, and best practices for resource management in network environments.',
  },
  {
    title: 'Cybersecurity Fundamentals',
    issuer: 'APNIC Academy',
    date: 'November 2025',
    credentialUrl: '#',
    imageUrl: '/cybersecurity-fundamentals.jpg',
    description: 'Comprehensive course on cybersecurity basics including threat vectors, network security, encryption, and defense strategies for protecting digital assets.',
  },
  {
    title: 'Cybersecurity Awareness',
    issuer: 'APNIC Academy',
    date: 'November 2025',
    credentialUrl: '#',
    imageUrl: '/Cybersecurity-Awareness.jpg',
    description: 'Completed webinar course covering cybersecurity fundamentals, threat awareness, and best practices for online security in modern digital environments.',
  },
],
blogs: [
  {
    title: 'Building Scalable APIs with Node.js and Express',
    category: 'Backend Development',
    // readTime: '8 min read',
    date: 'January 2024',
    summary: 'Learn how to design and build production-ready REST APIs using Node.js and Express. Covering middleware architecture, error handling, rate limiting, database optimization, and deployment best practices for scalable applications.',
    slug: 'building-scalable-apis-nodejs',
    imageUrl: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&w=800',
    fullContent: `
      <h2>Introduction</h2>
      <p>Building scalable APIs requires careful planning and architecture decisions. In this guide, we'll explore best practices for creating Node.js/Express APIs that can handle high traffic loads while maintaining performance and reliability.</p>
      
      <h2>Middleware Architecture</h2>
      <p>Proper middleware organization is crucial for maintainable APIs. We'll discuss patterns for authentication, validation, logging, and error handling middleware.</p>
      
      <h2>Database Optimization</h2>
      <p>Learn about connection pooling, query optimization, and caching strategies to reduce database load and improve response times.</p>
      
      <h2>Deployment Strategies</h2>
      <p>Explore containerization with Docker, load balancing techniques, and monitoring solutions for production deployments.</p>
    `,
    tags: ['Node.js', 'Express', 'REST API', 'Backend', 'Performance']
  },
  {
    title: 'Network Security Fundamentals for Web Developers',
    category: 'Cybersecurity',
    // readTime: '10 min read',
    date: 'December 2023',
    summary: 'Essential network security concepts every web developer should master. From SSL/TLS implementation to firewall configurations and secure communication protocols, this guide covers practical security measures for modern web applications.',
    slug: 'network-security-fundamentals',
    imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800',
    fullContent: `
      <h2>Why Security Matters</h2>
      <p>With increasing cyber threats, understanding network security is no longer optional for developers. This guide covers the essential knowledge you need to build secure applications.</p>
      
      <h2>Encryption Essentials</h2>
      <p>Deep dive into SSL/TLS protocols, certificate management, and implementing HTTPS correctly in your applications.</p>
      
      <h2>Common Vulnerabilities</h2>
      <p>Learn about XSS, CSRF, SQL injection, and other common attacks, along with effective prevention strategies.</p>
      
      <h2>Security Headers</h2>
      <p>Implement proper security headers like CSP, HSTS, and X-Frame-Options to protect your applications.</p>
    `,
    tags: ['Security', 'Networking', 'HTTPS', 'Encryption', 'OWASP']
  },
  {
    title: 'Mastering React Hooks: Patterns and Performance',
    category: 'Frontend Development',
    // readTime: '12 min read',
    date: 'February 2024',
    summary: 'Advanced guide to React hooks covering custom hook patterns, performance optimization with useMemo and useCallback, common pitfalls to avoid, and best practices for building maintainable component architectures.',
    slug: 'react-hooks-best-practices',
    imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800',
    fullContent: `
      <h2>The Hook Revolution</h2>
      <p>React hooks transformed how we write React components. Let's explore advanced patterns and optimization techniques.</p>
      
      <h2>Custom Hook Patterns</h2>
      <p>Learn to create reusable custom hooks for authentication, form handling, API calls, and state management.</p>
      
      <h2>Performance Optimization</h2>
      <p>Master useMemo, useCallback, and React.memo to prevent unnecessary re-renders and improve application performance.</p>
      
      <h2>Common Pitfalls</h2>
      <p>Avoid infinite loops, stale closures, and other common hook-related issues with practical examples and solutions.</p>
    `,
    tags: ['React', 'Hooks', 'Frontend', 'Performance', 'JavaScript']
  },
  {
    title: 'TypeScript for Modern Frontend Development',
    category: 'TypeScript',
    // readTime: '9 min read',
    date: 'March 2024',
    summary: 'Comprehensive guide to TypeScript implementation in React applications. Learn advanced type patterns, utility types, generic components, and how to leverage TypeScript for better developer experience and application reliability.',
    slug: 'typescript-modern-frontend',
    imageUrl: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=800',
    fullContent: `
      <h2>TypeScript Advantages</h2>
      <p>Discover how TypeScript improves code quality, developer experience, and application reliability in frontend projects.</p>
      
      <h2>Advanced Type Patterns</h2>
      <p>Explore discriminated unions, conditional types, mapped types, and utility types for complex scenarios.</p>
      
      <h2>React with TypeScript</h2>
      <p>Learn best practices for typing props, state, events, and custom hooks in React components.</p>
      
      <h2>Third-Party Libraries</h2>
      <p>Strategies for using TypeScript with popular libraries like React Router, Redux, and various UI frameworks.</p>
    `,
    tags: ['TypeScript', 'React', 'Frontend', 'Type Safety', 'Development']
  },
  {
    title: 'Docker & CI/CD for Full Stack Applications',
    category: 'DevOps',
    // readTime: '11 min read',
    date: 'April 2024',
    summary: 'Complete guide to containerizing full stack applications with Docker and implementing robust CI/CD pipelines. Cover multi-stage builds, Docker Compose for development, and automated deployment strategies for modern web applications.',
    slug: 'docker-ci-cd-fullstack',
    imageUrl: 'https://images.unsplash.com/photo-1581276879432-15e50529f34b?auto=format&fit=crop&w=800',
    fullContent: `
      <h2>Containerization Fundamentals</h2>
      <p>Learn the basics of Docker, containerization benefits, and how to containerize Node.js, React, and database services.</p>
      
      <h2>Docker Compose for Development</h2>
      <p>Set up efficient development environments with hot reloading, shared volumes, and service orchestration.</p>
      
      <h2>CI/CD Pipeline Design</h2>
      <p>Build automated pipelines with GitHub Actions or GitLab CI for testing, building, and deploying applications.</p>
      
      <h2>Production Best Practices</h2>
      <p>Security considerations, multi-stage builds, image optimization, and monitoring for production containers.</p>
    `,
    tags: ['Docker', 'CI/CD', 'DevOps', 'Containers', 'Deployment']
  },
  {
    title: 'Modern CSS: Flexbox, Grid & CSS-in-JS Solutions',
    category: 'CSS',
    // readTime: '7 min read',
    date: 'May 2024',
    summary: 'Deep dive into modern CSS techniques including Flexbox layouts, CSS Grid systems, and CSS-in-JS solutions like Styled Components and Emotion. Learn responsive design patterns and performance optimization strategies.',
    slug: 'modern-css-techniques',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800',
    fullContent: `
      <h2>Layout Evolution</h2>
      <p>From floats to Flexbox and Grid - understanding the modern CSS layout landscape.</p>
      
      <h2>Responsive Design Patterns</h2>
      <p>Mobile-first approaches, responsive typography, and container queries for flexible layouts.</p>
      
      <h2>CSS-in-JS Solutions</h2>
      <p>Compare Styled Components, Emotion, and other CSS-in-JS libraries for component-based styling.</p>
      
      <h2>Performance Considerations</h2>
      <p>Optimize CSS delivery, reduce render blocking, and implement critical CSS for faster load times.</p>
    `,
    tags: ['CSS', 'Flexbox', 'CSS Grid', 'Styled Components', 'Responsive']
  }
],
};
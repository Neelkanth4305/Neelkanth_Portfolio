/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION FILE
 * Edit all personal info, links, WhatsApp number, projects, skills, and
 * timeline entries here. Every section reads directly from this single file.
 * ============================================================================
 */

export const portfolioConfig = {
  personal: {
    name: 'Neelkanth Parekh',
    shortName: 'Neelkanth',
    fullName: 'Neelkanth Parekh',
    initials: 'NP',
    brandTag: 'NEELKANTH // GALAXY',
    roles: [
      'Full-Stack Developer',
      'UI Engineer',
      'Problem Solver',
    ],
    roleLine: 'Full-Stack Developer • UI Engineer • Problem Solver',
    tagline:
      'Crafting high-performance web & mobile architectures with precision engineering, fluid motion, and thoughtful interfaces.',
    bio: [
      'I am Neelkanth Parekh, a Full-Stack Developer and UI Engineer pursuing my Master of Science in Information Technology (MSc.IT) at LJ University, Ahmedabad, after graduating with a BSc.IT (8.4 CGPA).',
      'From scalable .NET and Django backends to interactive React, Angular, and Android experiences—and hands-on security exploration on TryHackMe—I turn complex workflows into fast, resilient digital systems.',
    ],
    location: 'Ahmedabad, India',
    timezone: 'Asia/Kolkata',
    email: 'neelkanthpparekh@gmail.com',
    whatsappNumber: '919876543210', // Replace with your WhatsApp number (country code + number without '+' or spaces)
    whatsappPrefill:
      'Hi Neelkanth! I explored your Project Galaxy portfolio and would love to discuss an opportunity.',
    availability: {
      status: 'Available for work',
      isAvailable: true,
      currentlyBuilding: 'Project Galaxy & Distributed Commerce APIs',
    },
    avatarNote: 'MSc.IT @ LJ University • Ahmedabad',
  },

  socials: [
    {
      label: 'GitHub',
      url: 'https://github.com/Neelkanth4305',
      handle: '@Neelkanth4305',
      icon: 'Github',
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/neelkanth-parekh',
      handle: '/in/neelkanth-parekh',
      icon: 'Linkedin',
    },
    {
      label: 'X (Twitter)',
      url: 'https://x.com/NeelkanthParekh',
      handle: '@NeelkanthParekh',
      icon: 'Twitter',
    },
    {
      label: 'TryHackMe',
      url: 'https://tryhackme.com/dashboard',
      handle: 'Security Labs',
      icon: 'Shield',
    },
    {
      label: 'Email',
      url: 'mailto:neelkanthpparekh@gmail.com',
      handle: 'neelkanthpparekh@gmail.com',
      icon: 'Mail',
    },
    {
      label: 'WhatsApp',
      url: 'https://wa.me/919876543210',
      handle: 'Direct Chat',
      icon: 'MessageCircle',
    },
  ],

  stats: [
    { label: 'Shipped Systems', value: 5, suffix: '+', detail: 'Web & Android Platforms' },
    { label: 'BSc.IT CGPA', value: 8.4, decimals: 1, suffix: '', detail: 'LJ University Honors' },
    { label: 'Core Technologies', value: 18, suffix: '+', detail: 'Frontend, Backend & Tools' },
    { label: 'End-to-End Builds', value: 100, suffix: '%', detail: 'Auth, APIs & UI Craft' },
  ],

  skills: {
    Frontend: [
      { name: 'React', level: 92, category: 'UI Framework' },
      { name: 'Angular', level: 86, category: 'SPA Framework' },
      { name: 'JavaScript', level: 90, category: 'Language' },
      { name: 'HTML5', level: 95, category: 'Markup' },
      { name: 'CSS3', level: 92, category: 'Styling' },
      { name: 'Bootstrap', level: 88, category: 'UI Kit' },
    ],
    Backend: [
      { name: 'Python', level: 90, category: 'Language' },
      { name: 'Django', level: 88, category: 'Web Framework' },
      { name: '.NET', level: 86, category: 'Enterprise Stack' },
      { name: 'Java', level: 84, category: 'Language / Android' },
      { name: 'Node.js', level: 85, category: 'Runtime' },
      { name: 'SQL / MySQL', level: 88, category: 'Relational DB' },
      { name: 'MongoDB', level: 83, category: 'NoSQL DB' },
    ],
    Tools: [
      { name: 'Git & GitHub', level: 90, category: 'Version Control' },
      { name: 'VS Code', level: 95, category: 'IDE' },
      { name: 'Postman', level: 89, category: 'API Testing' },
      { name: 'Figma', level: 85, category: 'UI/UX Design' },
      { name: 'Miro', level: 84, category: 'System Mapping' },
      { name: 'Jupyter Lab', level: 82, category: 'Notebooks' },
      { name: 'Google Colab', level: 82, category: 'Cloud Compute' },
    ],
  },

  projects: [
    {
      id: 'palzora-ecommerce',
      title: 'Palzora E-Commerce Platform',
      subtitle: 'Full-Stack .NET Application',
      planetName: 'Aethel-01',
      planetColor: '#7c3aed',
      planetAccent: '#22d3ee',
      orbitRadius: 3.1,
      orbitSpeed: 0.34,
      planetSize: 0.48,
      hasRing: true,
      category: 'Full-Stack Web',
      year: '2025',
      summary:
        'Enterprise-grade full-stack e-commerce platform engineered with a .NET backend, featuring catalog browsing, cart workflows, order management, and secure user authentication.',
      highlights: [
        'Developed a full-stack e-commerce web application with product listing, dynamic shopping cart, and end-to-end order management.',
        'Implemented secure user authentication and role-protected login workflows powered by the .NET backend.',
        'Integrated RESTful backend APIs with the frontend for reliable product inventory and customer session management.',
      ],
      tech: ['.NET', 'C#', 'SQL', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
      liveUrl: 'https://github.com/Neelkanth4305',
      githubUrl: 'https://github.com/Neelkanth4305',
      mockupType: 'ecommerce',
      metrics: [
        { label: 'Auth', value: 'Token + Role' },
        { label: 'Core', value: '.NET APIs' },
        { label: 'Modules', value: 'Catalog • Cart • Orders' },
      ],
    },
    {
      id: 'quickzey-commerce',
      title: 'Quickzey Quick Commerce',
      subtitle: 'Angular Application',
      planetName: 'Velocis-02',
      planetColor: '#22d3ee',
      planetAccent: '#a78bfa',
      orbitRadius: 4.5,
      orbitSpeed: 0.25,
      planetSize: 0.44,
      hasRing: false,
      category: 'Quick Commerce SPA',
      year: '2025',
      summary:
        'High-velocity quick commerce single-page application built in Angular for instant product discovery, real-time cart sync, and authenticated checkout flows.',
      highlights: [
        'Built a quick commerce web application engineered for fast product browsing, filtering, and rapid ordering.',
        'Developed reactive cart functionality and a complete user authentication system.',
        'Connected Angular frontend services with backend APIs for real-time inventory and order state updates.',
      ],
      tech: ['Angular', 'TypeScript', 'RxJS', 'REST APIs', 'CSS3', 'Bootstrap'],
      liveUrl: 'https://github.com/Neelkanth4305',
      githubUrl: 'https://github.com/Neelkanth4305',
      mockupType: 'quickcommerce',
      metrics: [
        { label: 'Architecture', value: 'Angular SPA' },
        { label: 'Data Flow', value: 'Real-Time Sync' },
        { label: 'UX Focus', value: '10-Min Discovery' },
      ],
    },
    {
      id: 'rasoraa-restaurant',
      title: 'Rasoraa Restaurant App',
      subtitle: 'React Application',
      planetName: 'Pyra-03',
      planetColor: '#f472b6',
      planetAccent: '#fb923c',
      orbitRadius: 5.9,
      orbitSpeed: 0.19,
      planetSize: 0.46,
      hasRing: true,
      category: 'Hospitality & Ordering',
      year: '2024',
      summary:
        'Responsive React dining and food-ordering experience featuring curated menu browsing, interactive cart management, and authenticated customer accounts.',
      highlights: [
        'Developed a modern restaurant web application with categorized menu display and seamless food ordering workflows.',
        'Implemented interactive cart management and user login features for personalized order tracking.',
        'Crafted a responsive React UI integrated cleanly with backend APIs for live menu and order operations.',
      ],
      tech: ['React', 'JavaScript', 'Node.js', 'MongoDB', 'CSS3'],
      liveUrl: 'https://github.com/Neelkanth4305',
      githubUrl: 'https://github.com/Neelkanth4305',
      mockupType: 'restaurant',
      metrics: [
        { label: 'Frontend', value: 'React Responsive' },
        { label: 'Ordering', value: 'Menu + Cart' },
        { label: 'Auth', value: 'User Sessions' },
      ],
    },
    {
      id: 'express-delivery',
      title: 'Express Delivery Platform',
      subtitle: 'Django Web Application',
      planetName: 'Orbital-04',
      planetColor: '#10b981',
      planetAccent: '#22d3ee',
      orbitRadius: 7.2,
      orbitSpeed: 0.14,
      planetSize: 0.5,
      hasRing: false,
      category: 'Logistics & Tracking',
      year: '2024',
      summary:
        'Full-featured logistics and courier management platform powered by Django, enabling shipment booking, live order status tracking, and dispatch request handling.',
      highlights: [
        'Created a logistics and delivery service platform supporting end-to-end parcel booking and dispatch workflows.',
        'Implemented live order tracking timelines and administrative request management.',
        'Engineered the backend with Django ORM and relational database integration for users, shipments, and order states.',
      ],
      tech: ['Python', 'Django', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
      liveUrl: 'https://github.com/Neelkanth4305',
      githubUrl: 'https://github.com/Neelkanth4305',
      mockupType: 'logistics',
      metrics: [
        { label: 'Engine', value: 'Django MVC' },
        { label: 'Tracking', value: 'Live Parcel States' },
        { label: 'Storage', value: 'Relational DB' },
      ],
    },
    {
      id: 'palzora-android',
      title: 'Palzora E-Commerce App',
      subtitle: 'Android Mobile Application',
      planetName: 'Nova-05',
      planetColor: '#f59e0b',
      planetAccent: '#f472b6',
      orbitRadius: 8.5,
      orbitSpeed: 0.11,
      planetSize: 0.42,
      hasRing: true,
      category: 'Mobile Commerce',
      year: '2024',
      summary:
        'Native Android companion commerce app delivering smooth mobile product browsing, persistent cart checkout, and unified backend synchronization with the Palzora ecosystem.',
      highlights: [
        'Developed a native mobile e-commerce application tailored for fast on-the-go product discovery and ordering.',
        'Implemented mobile user authentication and responsive cart management flows.',
        'Connected the Android client with shared backend services to synchronize user profiles and orders.',
      ],
      tech: ['Java', 'Android SDK', 'REST APIs', 'SQL', 'Material UI'],
      liveUrl: 'https://github.com/Neelkanth4305',
      githubUrl: 'https://github.com/Neelkanth4305',
      mockupType: 'mobile',
      metrics: [
        { label: 'Platform', value: 'Android Native' },
        { label: 'Language', value: 'Java' },
        { label: 'Sync', value: 'Unified Backend' },
      ],
    },
  ],

  education: [
    {
      id: 'msc-it',
      period: '2025 – Present',
      degree: 'Master of Science in Information Technology (MSc.IT)',
      institution: 'LJ University',
      location: 'Ahmedabad, India',
      status: 'Pursuing',
      grade: 'Postgraduate',
      description:
        'Deepening expertise in enterprise software architecture, distributed web systems, cloud-native workflows, and applied UI engineering.',
      coursework: ['Advanced Full-Stack Systems', 'Distributed Databases', 'Software Engineering', 'Cloud & Security'],
    },
    {
      id: 'bsc-it',
      period: '2022 – 2025',
      degree: 'Bachelor of Science in Information Technology (BSc.IT)',
      institution: 'LJ University',
      location: 'Ahmedabad, India',
      status: 'Completed',
      grade: 'CGPA: 8.4 / 10',
      description:
        'Graduated with strong academic standing (8.4 CGPA) while building five full-stack web and mobile products spanning .NET, Angular, React, Django, and Android.',
      coursework: ['Web & Mobile App Development', 'Database Management', 'Object-Oriented Programming', 'Data Structures'],
    },
  ],

  milestones: [
    {
      id: 'ms-projects',
      year: '2024 – 2025',
      category: 'Product Engineering',
      title: '5 Full-Stack & Mobile Systems Shipped',
      subtitle: '.NET • Angular • React • Django • Android',
      description:
        'Architected and delivered end-to-end applications across e-commerce, quick commerce, hospitality ordering, logistics tracking, and native Android.',
      metric: '5 Platforms',
      accent: 'from-violet-500 to-cyan-400',
    },
    {
      id: 'ms-icmotarss',
      year: '2024',
      category: 'Conference Showcase',
      title: 'ICMOTARSS Poster Presentation',
      subtitle: 'LJ University Technical Symposium',
      description:
        'Designed and presented a technical poster at ICMOTARSS held at LJ University, distilling system architecture and technical findings for faculty and peers.',
      metric: 'ICMOTARSS',
      accent: 'from-cyan-400 to-pink-400',
    },
    {
      id: 'ms-academic',
      year: '2025',
      category: 'Academic Distinction',
      title: 'BSc.IT Honours — 8.4 CGPA',
      subtitle: 'LJ University, Ahmedabad',
      description:
        'Maintained consistent top-tier academic results throughout undergraduate studies alongside real-world full-stack development.',
      metric: '8.4 CGPA',
      accent: 'from-pink-400 to-amber-400',
    },
    {
      id: 'ms-security',
      year: 'Ongoing',
      category: 'Cybersecurity & Craft',
      title: 'TryHackMe Hands-On Security Labs',
      subtitle: 'Web Exploitation & Defensive Foundations',
      description:
        'Continuously sharpening secure coding instincts, authentication hardening, and network/web security analysis via interactive TryHackMe rooms.',
      metric: 'TryHackMe',
      accent: 'from-emerald-400 to-cyan-400',
    },
  ],

  achievements: [
    {
      id: 'ach-1',
      tag: 'Academic Excellence',
      title: 'BSc.IT Distinction — 8.4 CGPA',
      org: 'LJ University, Ahmedabad',
      quote:
        'Consistent academic performance combined with hands-on software delivery across five full-stack and mobile applications during undergraduate studies.',
      metric: '8.4 CGPA',
    },
    {
      id: 'ach-2',
      tag: 'Conference Participation',
      title: 'ICMOTARSS Poster Presentation',
      org: 'LJ University Tech Symposium',
      quote:
        'Designed and presented a technical poster at ICMOTARSS, communicating software concepts clearly to faculty reviewers and peers.',
      metric: 'ICMOTARSS',
    },
    {
      id: 'ach-3',
      tag: 'Polyglot Engineering',
      title: 'Cross-Stack Product Delivery',
      org: '.NET • Angular • React • Django • Android',
      quote:
        'Built end-to-end authentication, REST APIs, database schemas, and responsive interfaces across five distinct ecosystems from web to native Android.',
      metric: '5 Platforms',
    },
    {
      id: 'ach-4',
      tag: 'Security & Craft',
      title: 'TryHackMe & UI Engineering',
      org: 'TryHackMe • Figma • Miro • React',
      quote:
        'Pairs UI engineering and system design with practical security fundamentals practiced on TryHackMe labs.',
      metric: 'Full-Stack + Sec',
    },
  ],
};

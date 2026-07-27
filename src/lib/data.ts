export interface Project {
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  architecture: string[];
  period: string;
  type: string;
  liveLink: string;
  githubLink: string;
  image: string;
  highlights: string[];
}

export interface Experience {
  title: string;
  company: string;
  location: string;
  period: string;
  type: string;
  responsibilities: string[];
}

export interface SkillCategory {
  name: string;
  description: string;
  skills: string[];
}

export const personalInfo = {
  name: "Teddy Anangwe",
  titles: [
    "Full Stack Software Engineer",
    "Solutions Architect",
    "Backend Systems Engineer",
  ],
  bio: `Senior Full-Stack Software Developer specializing in enterprise-grade distributed systems, microservices architecture, and modern web applications. I design and build scalable, high-performance solutions using Java Spring Boot, Next.js, and cloud-native technologies — delivering measurable impact through clean architecture and engineering excellence.`,
  email: "teddyanangwe@gmail.com",
  phone: "+254 746 711 570",
  phoneRaw: "+254746711570",
  github: "https://github.com/Scylla34",
  linkedin: "https://linkedin.com/in/teddy-anangwe",
  whatsapp: "https://wa.me/254746711570",
  location: "Nairobi, Kenya",
  resumePath: "/resume/teddy_anangwe.pdf",
  profileImage: "/images/profile/teddy-profile.jpg",
  stats: {
    projects: "3+",
    experience: "2+",
    certifications: "4+",
  },
} as const;

export const projects: Project[] = [
  {
    title: "Leasing Master",
    description:
      "Enterprise leasing management platform for Equity BCDC, automating lease lifecycle workflows, portfolio tracking, and financial reporting.",
    longDescription:
      "A comprehensive leasing management system built for Equity BCDC to streamline end-to-end lease lifecycle operations. The platform handles lease origination, contract management, payment scheduling, portfolio analytics, and regulatory compliance reporting. Designed with a microservices backbone to support high transaction volumes across multiple branches while maintaining data consistency and audit integrity.",
    technologies: ["Java 21", "Spring Boot", "Next.js", "PostgreSQL", "Redis", "Docker"],
    architecture: ["Microservices", "Event-Driven", "CQRS", "API Gateway"],
    period: "May 2026 — August 2026",
    type: "Enterprise Platform",
    liveLink: "#",
    githubLink: "#",
    image: "/images/projects/leasing_management.png",
    highlights: [
      "Architected lease lifecycle engine handling origination through maturity",
      "Built real-time portfolio dashboard with complex financial calculations",
      "Implemented CQRS pattern separating read/write for performance at scale",
      "Designed multi-branch data isolation with centralized reporting layer",
    ],
  },
  {
    title: "InsureMaster",
    description:
      "Enterprise insurance management platform automating complex bancassurance workflows with microservices architecture.",
    longDescription:
      "A modern enterprise insurance management platform built on a distributed microservices architecture. The system automates complex bancassurance operational workflows, integrating policy management, claims processing, premium calculations, and partner integrations into a unified, scalable platform that significantly reduces manual intervention and improves operational throughput.",
    technologies: ["Java 21", "Spring Boot", "Next.js", "PostgreSQL", "Redis", "Kafka"],
    architecture: ["Microservices", "Event-Driven", "API Gateway", "Service Discovery"],
    period: "April 2025 — Present",
    type: "Enterprise Platform",
    liveLink: "#",
    githubLink: "#",
    image: "/images/projects/bancassurance.png",
    highlights: [
      "Designed distributed microservices handling 10K+ daily transactions",
      "Implemented Redis caching reducing response times by 60%",
      "Built event-driven workflows with Kafka for async processing",
      "Engineered robust authentication with Spring Security & JWT",
    ],
  },
  {
    title: "EMEC Church ERP",
    description:
      "Comprehensive ERP solution for church administration — membership, finance, events, and organizational workflows.",
    longDescription:
      "A full-featured ERP system designed for church administration, covering membership management, financial accounting, event coordination, communication workflows, and comprehensive reporting. The platform serves hundreds of members with role-based access, automated notifications, and real-time dashboards that streamline organizational operations.",
    technologies: ["Angular", "Spring Boot", "PostgreSQL", "Docker", "TypeScript"],
    architecture: ["Modular Monolith", "REST APIs", "Role-Based Access Control"],
    period: "January 2025 — March 2025",
    type: "Full Stack Application",
    liveLink: "https://emc-utawala.netlify.app/home",
    githubLink: "#",
    image: "/images/projects/emc.png",
    highlights: [
      "Built 12+ interconnected modules serving 500+ active members",
      "Implemented secure financial workflows with audit trails",
      "Designed responsive UI with complex data visualization",
      "Engineered automated reporting reducing admin workload by 40%",
    ],
  },
  {
    title: "Generous Givers Family",
    description:
      "Community platform streamlining donor engagement, fundraising, and organizational management with real-world impact.",
    longDescription:
      "A community-focused platform that streamlines donor engagement, member interactions, fundraising activities, and organizational management for a non-profit supporting disadvantaged children. The system features secure data handling, comprehensive reporting, and scalable architecture designed to grow with the organization's mission.",
    technologies: ["Angular", "Node.js", "PostgreSQL", "Java Spring Boot"],
    architecture: ["Layered Architecture", "Secure APIs", "Scalable Design"],
    period: "January 2026",
    type: "Community Platform",
    liveLink: "https://generousgiversfamily.netlify.app",
    githubLink: "#",
    image: "/images/projects/generous_givers.png",
    highlights: [
      "Built secure donor management with encrypted PII handling",
      "Implemented real-time dashboards for fundraising analytics",
      "Designed mobile-first responsive experience for field workers",
      "Created scalable architecture supporting organizational growth",
    ],
  },
];

export const experiences: Experience[] = [
  {
    title: "Full Stack Software Developer",
    company: "E&M TECHNOLOGY HOUSE",
    location: "Nairobi, Kenya",
    period: "April 2025 - Present",
    type: "Full-time",
    responsibilities: [
      "Architected and built enterprise Bancassurance platform using Java SpringBoot microservices and Next.js",
      "Designed RESTful API layer with Spring Security, JWT authentication, and role-based access control",
      "Implemented Redis caching and Kafka event-driven workflows for high-performance processing",
      "Developed responsive frontend components with Next.js, TypeScript, and Tailwind CSS",
      "Optimized database queries and schema design for PostgreSQL achieving sub-100ms response times",
      "Collaborated with cross-functional teams in Agile sprints delivering features bi-weekly",
      "Established CI/CD pipelines and Docker containerization for consistent deployments",
      "Conducted code reviews ensuring architectural consistency and code quality standards",
    ],
  },
  {
    title: "ICT Instructor",
    company: "Highridge International",
    location: "Nairobi, Kenya",
    period: "June 2025 - November 2025",
    type: "Full-time",
    responsibilities: [
      "Created comprehensive instructional materials for software development courses",
      "Delivered engaging lectures on programming concepts and modern development practices",
      "Mentored students in project development and problem-solving techniques",
      "Updated course content to align with current industry trends and technologies",
    ],
  },
  {
    title: "Software Developer Intern",
    company: "E&M TECHNOLOGY HOUSE",
    location: "Nairobi, Kenya",
    period: "January 2025 - April 2025",
    type: "Internship",
    responsibilities: [
      "Designed user-friendly web interfaces using ReactJS, Angular, and TypeScript",
      "Built backend applications with Java Spring Boot ensuring efficient data processing",
      "Integrated third-party APIs to enhance application functionality",
      "Collaborated on design, coding, and debugging tasks with senior engineers",
      "Developed and tested software applications leveraging Spring Boot for robustness",
    ],
  },
  {
    title: "Intern",
    company: "Computer Ways",
    location: "Nairobi, Kenya",
    period: "May 2023 - August 2023",
    type: "Internship",
    responsibilities: [
      "Developed backend systems using PHP, MySQL, PostgreSQL, MongoDB, and Oracle",
      "Executed frontend development projects utilizing ReactJS and modern tooling",
      "Configured network infrastructure and performed preventive maintenance",
      "Gained hands-on experience with full-stack development workflows",
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    name: "Backend Engineering",
    description: "Building robust, scalable server-side systems",
    skills: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "REST APIs",
      "Node.js",
      "PHP",
      "Laravel",
    ],
  },
  {
    name: "Frontend Engineering",
    description: "Crafting performant, accessible user experiences",
    skills: [
      "Next.js",
      "React",
      "Angular",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Responsive Design",
    ],
  },
  {
    name: "Architecture & Systems",
    description: "Designing distributed, fault-tolerant architectures",
    skills: [
      "Microservices",
      "Event-Driven Architecture",
      "API Gateway",
      "Service Discovery",
      "System Design",
      "Distributed Systems",
    ],
  },
  {
    name: "Databases & Data",
    description: "Managing data at scale with reliability",
    skills: [
      "PostgreSQL",
      "Redis",
      "MongoDB",
      "Oracle",
      "MySQL",
      "Caching Strategies",
    ],
  },
  {
    name: "DevOps & Cloud",
    description: "Shipping and operating software in production",
    skills: [
      "Docker",
      "Kubernetes",
      "Kafka",
      "Git & CI/CD",
      "Cloud-Native Development",
      "MS Azure",
    ],
  },
  {
    name: "Professional Practices",
    description: "Engineering discipline and team collaboration",
    skills: [
      "Agile / Scrum",
      "Code Review",
      "Technical Documentation",
      "Test-Driven Development",
      "Performance Optimization",
    ],
  },
];

export const aboutContent = {
  subtitle: "From Foundation to Innovation",
  paragraphs: [
    "My journey in software development began with intensive training at Cyber Shujaa, where I mastered full-stack development and systems engineering. This foundation prepared me to tackle real-world challenges in enterprise software architecture and distributed systems.",
    "Starting as an intern at Computer Ways, I gained practical experience across the full technology stack — from database design with PostgreSQL, MongoDB, and Oracle to frontend development with React. This hands-on experience taught me the importance of building robust, scalable solutions from day one.",
    "Today at E&M Technology House, I architect and build enterprise-grade distributed systems for Bancassurance platforms, designing microservices with Java Spring Boot, implementing event-driven workflows with Kafka, and delivering high-performance applications through modern frontend technologies and cloud-native practices.",
  ],
  timeline: [
    {
      period: "April 2025 - Present",
      description: "Full Stack Software Developer at E&M Technology House",
    },
    {
      period: "2018 - 2024",
      description: "BSc. Computer Science - Second Class Honours Upper Division",
    },
    {
      period: "2023 - 2024",
      description: "Cloud and Network Security - Cyber Shujaa",
    },
  ],
  cards: [
    {
      title: "Education Excellence",
      text: "BSc. Computer Science - Upper Division",
      subtext: "Maseno University (2018-2024)",
      highlight: "Upper Division",
    },
    {
      title: "Certifications",
      text: "PLP Software Development",
      subtext: "Cloud and Network Security",
      highlight: "4+ Certificates",
    },
    {
      title: "Community Impact",
      text: "Generous Givers Family",
      subtext: "Supporting disadvantaged and vulnerable children",
      highlight: "Making a Difference",
    },
  ],
} as const;

export const navItems = ["About", "Experience", "Projects", "Skills", "Contact"] as const;

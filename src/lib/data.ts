export interface Project {
  title: string;
  role: string;
  description: string;
  longDescription: string;
  contribution: string;
  technologies: string[];
  period: string | null;
  type: string;
  liveLink: string | null;
  image: string | null;
  artwork: "education" | "community" | "church" | "commerce" | "leasing" | "insurance";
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
  name: "Teddy Amalemba Anangwe",
  titles: [
    "Full-Stack Software Engineer",
    "Enterprise Application Developer",
    "AI-Powered Application Developer",
  ],
  bio: `I build full-stack applications that connect thoughtful React and Next.js interfaces with Java and Spring Boot services, secure REST APIs, and data-driven workflows. My work spans enterprise insurance and compliance systems, integrations, and AI-enabled learning tools.`,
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
    projects: "6",
    experience: "3+",
    certifications: "5",
  },
} as const;

export const projects: Project[] = [
  {
    title: "EduEdge — Homework Helper",
    role: "Full-Stack Developer",
    description:
      "An AI-assisted learning tool that helps parents support their children with homework through conversational guidance and image-based question answering.",
    longDescription:
      "Homework Helper combines a MERN application with a Python AI microservice. Parents can upload homework images for OCR-based text extraction and question answering, manage profiles and avatars, and subscribe using Safaricom Daraja (M-Pesa). Free-tier usage tracking, warnings, and inactivity-based session expiry support a clear, controlled learning experience.",
    contribution:
      "Built the full-stack application and connected Cohere-powered chat, OCR and image uploads, M-Pesa subscriptions, usage limits, profiles, and five-minute inactivity logout.",
    technologies: ["MongoDB", "Express", "React", "Node.js", "Python", "Cohere API", "OCR", "Safaricom Daraja API"],
    period: "Personal project",
    type: "AI-powered learning",
    liveLink: "https://eduedge.netlify.app/",
    image: "/images/projects/eduedge.png",
    artwork: "education",
    highlights: [
      "Conversational homework support through Cohere and a Python microservice",
      "OCR-assisted question answering from uploaded images",
      "M-Pesa subscriptions with free-tier tracking and usage warnings",
      "User profiles, avatar uploads, and automatic logout after five minutes idle",
    ],
  },
  {
    title: "Jambo POS",
    role: "Full-Stack Developer",
    description:
      "A wholesale and retail point-of-sale product for Kenyan businesses, designed around offline-first operations, mixed payment methods, and wholesale sales workflows.",
    longDescription:
      "The public demo opens on a business-scoped sign-in screen. Its product information describes offline operation with automatic sync, M-Pesa/card/cash split payments, wholesale quotes and delivery notes, and KRA eTIMS-compliant receipts. The public deployment does not expose its backend or data-store implementation.",
    contribution:
      "Developed the POS application experience. Publicly verifiable functionality includes business-specific sign-in and the product’s offline, payment, wholesale-document, and receipt workflows.",
    technologies: ["Next.js"],
    period: "Live product",
    type: "Point of sale",
    liveLink: "https://jambo-pos.netlify.app/login",
    image: "/images/projects/jambo.png",
    artwork: "commerce",
    highlights: [
      "Business-specific sign-in for a multi-tenant product",
      "Offline-first operation with automatic synchronization",
      "M-Pesa, card, and cash payments, including split payments",
      "Wholesale quotes, delivery notes, and eTIMS-compliant receipts",
    ],
  },
  {
    title: "Generous Givers Family",
    role: "Full-Stack Developer",
    description:
      "A public engagement site and programme-management platform for a Kenyan organization supporting vulnerable children and coordinating donors, beneficiaries, funds, and volunteers.",
    longDescription:
      "The programme-management system supports donor, beneficiary, fund, and volunteer administration for programmes serving more than 500 children. The public site introduces the organization’s mission and lets supporters explore programmes, get involved, and donate. The documented application stack is Java Spring Boot, Next.js, and PostgreSQL.",
    contribution:
      "Developed the full-stack programme-management platform and public-facing experience, connecting programme operations with the organization’s donor and volunteer engagement.",
    technologies: ["Java", "Spring Boot", "Next.js", "PostgreSQL"],
    period: "2025",
    type: "Programme management",
    liveLink: "https://generousgiversfamily.netlify.app/",
    image: "/images/projects/generous_givers.png",
    artwork: "community",
    highlights: [
      "Donor, beneficiary, fund, and volunteer management",
      "Programme workflows supporting more than 500 children",
      "Public information, donation, and volunteer-engagement pages",
      "Java Spring Boot, Next.js, and PostgreSQL",
    ],
  },
  {
    title: "EMC Utawala",
    role: "Full-Stack Developer",
    description:
      "A church website and internal ERP supporting community engagement alongside member administration, tithes, and volunteer scheduling.",
    longDescription:
      "Delivered the Evangelistic Miracle Church public website and an internal ERP for member management, tithes, and volunteer scheduling. The live site presents service information, events, outreach, giving, and contact details. The CV reports a 50% increase in digital engagement following delivery.",
    contribution:
      "Delivered the public website and internal management system, bringing church information and service access online while supporting administrative workflows.",
    technologies: ["Next.js"],
    period: "2025",
    type: "Website & ERP",
    liveLink: "https://emc-utawala.netlify.app/home",
    image: "/images/projects/emc.png",
    artwork: "church",
    highlights: [
      "Public church website with services, events, outreach, giving, and contact information",
      "Internal ERP for membership, tithes, and volunteer scheduling",
      "CV-reported 50% increase in digital engagement",
    ],
  },
  {
    title: "Leasing Management System",
    role: "Lead Frontend Developer",
    description:
      "A private enterprise leasing platform with synchronized reporting and configurable business reports.",
    longDescription:
      "Led frontend architecture and delivery for an enterprise leasing management system using React, Next.js, and TypeScript. Implemented Debezium-based change data capture to synchronize backend services with reporting layers, and designed a custom JasperReports builder so business users can create dynamic reports with less manual effort.",
    contribution:
      "Owned the frontend architecture, implemented the reporting data-sync workflow, and built the custom report builder for business users.",
    technologies: ["React", "Next.js", "TypeScript", "Debezium", "JasperReports"],
    period: null,
    type: "Enterprise leasing",
    liveLink: null,
    image: "/images/projects/leasing_management.png",
    artwork: "leasing",
    highlights: [
      "Lead frontend architecture using React, Next.js, and TypeScript",
      "Debezium-based change data capture for near-real-time reporting synchronization",
      "Custom JasperReports builder for dynamic business reports",
      "Reduced manual reporting effort through self-service report creation",
    ],
  },
  {
    title: "Insure Master",
    role: "Full-Stack Developer",
    description:
      "An end-to-end insurance platform supporting the journey from quotation and underwriting through claims and customer self-service.",
    longDescription:
      "Built an insurance platform spanning quotation, underwriting, claims, and customer self-service. The CV reports a 35% reduction in policy processing time. This is private enterprise work and has no public demo.",
    contribution:
      "Developed the insurance workflows end to end, from quotation and underwriting to claims processing and customer self-service.",
    technologies: [],
    period: "2025",
    type: "Insurance platform",
    liveLink: null,
    image: "/images/projects/bancassurance.png",
    artwork: "insurance",
    highlights: [
      "Quotation and underwriting workflows",
      "Claims processing and customer self-service",
      "CV-reported 35% reduction in policy processing time",
    ],
  },
];

export const experiences: Experience[] = [
  {
    title: "Full Stack Software Developer",
    company: "E&M Technology House",
    location: "Nairobi, Kenya",
    period: "April 2024 – Present",
    type: "Professional role",
    responsibilities: [
      "Lead end-to-end development of an enterprise bancassurance platform for policy issuance, premium collection, and claims processing using Java, Spring Boot, Next.js, and PostgreSQL.",
      "Translate product requirements into technical specifications and maintainable frontend and backend architecture.",
      "Design REST APIs for secure, real-time data exchange between banking and insurance systems.",
      "Introduced unit and integration testing standards, contributing to an approximately 30% reduction in production bugs.",
      "Lead frontend architecture for a leasing management system using React, Next.js, and TypeScript; implemented Debezium change-data capture for synchronization with reporting layers.",
      "Designed a JasperReports builder so business users can create dynamic reports with less manual effort.",
      "Led frontend architecture for a responsive GRC platform with risk dashboards and compliance alerts, working with security and compliance stakeholders on regulatory and data-protection needs.",
    ],
  },
  {
    title: "ICT Instructor",
    company: "Hiridge International",
    location: "Nairobi, Kenya",
    period: "June 2024 – April 2025",
    type: "Part-time",
    responsibilities: [
      "Designed and delivered software-development curricula, mentoring learners from foundational concepts through practical project deployment.",
      "Facilitated coding workshops and aligned learning materials with current software-development practices.",
    ],
  },
  {
    title: "Software Developer Intern",
    company: "E&M Technology House",
    location: "Nairobi, Kenya",
    period: "February 2024 – April 2024",
    type: "Internship",
    responsibilities: [
      "Developed responsive interfaces using React, Angular, and TypeScript, integrated with Java Spring Boot APIs.",
      "Integrated payment gateways and SMS notification services into customer-facing transactional workflows.",
      "Optimized database queries, improving application response times by more than 40%.",
    ],
  },
  {
    title: "Software Developer Intern",
    company: "Computer Ways",
    location: "Nairobi, Kenya",
    period: "May 2023 – August 2023",
    type: "Internship",
    responsibilities: [
      "Built full-stack applications using PHP (Laravel), React, MySQL, PostgreSQL, and MongoDB.",
      "Configured Windows servers and troubleshot network issues to support reliable ICT operations.",
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    name: "Backend & API Development",
    description: "Connecting application workflows to dependable services",
    skills: [
      "Java",
      "Spring Boot",
      "REST API design & integration",
      "Node.js",
      "Python",
      "PHP",
      "Laravel",
      "Safaricom Daraja / M-Pesa",
    ],
  },
  {
    name: "Frontend Development",
    description: "Building responsive interfaces and reusable UI systems",
    skills: [
      "React",
      "Next.js",
      "Angular",
      "TypeScript",
      "JavaScript",
      "Component architecture",
      "State management",
      "Responsive design",
      "Performance optimization",
    ],
  },
  {
    name: "AI & Intelligent Features",
    description: "Adding practical AI capabilities to user-facing products",
    skills: [
      "Cohere API",
      "Google Gemini API",
      "LLM-powered chat",
      "OCR & document Q&A",
      "Prompt engineering",
      "Claude",
      "GitHub Copilot",
    ],
  },
  {
    name: "Databases & Data Modelling",
    description: "Designing and improving relational and NoSQL data stores",
    skills: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Oracle",
      "Relational & NoSQL modelling",
      "Query optimization",
    ],
  },
  {
    name: "Architecture & Delivery",
    description: "Integrating systems and delivering maintainable software",
    skills: [
      "Microservices",
      "Event-driven architecture",
      "Debezium change data capture",
      "Design systems",
      "Workflow automation",
      "Docker",
      "Git & CI/CD",
      "Unit & integration testing",
      "Code reviews",
      "Agile (Scrum / Kanban)",
    ],
  },
  {
    name: "Security & Infrastructure",
    description: "Considering secure handling and reliable operation",
    skills: [
      "Web security",
      "Authentication & session management",
      "Access-control fundamentals",
      "Sensitive-data handling",
      "Cloud & network security",
      "Linux",
      "Windows Server",
    ],
  },
];

export const aboutContent = {
  subtitle: "Full-stack engineering, grounded in real product work",
  paragraphs: [
    "I am a Nairobi-based software engineer who works across the application stack: shaping React, Next.js, and TypeScript experiences; building Java and Spring Boot services; integrating REST APIs; and working with relational and NoSQL databases.",
    "At E&M Technology House, I contribute to enterprise bancassurance, leasing, and governance, risk, and compliance systems. My work includes bank–insurance API integrations, change-data capture for reporting, a business-user reporting builder, and responsive risk and compliance workflows. The CV also records an insurance platform spanning quotation, underwriting, claims, and customer self-service, with a reported 35% reduction in policy processing time.",
    "I also build AI-enabled application features, including a homework assistant with Cohere chat, OCR-based image question answering, and M-Pesa subscriptions. I value clear requirements, secure data handling, testable code, and close collaboration with product, security, and compliance teams.",
  ],
  timeline: [
    {
      period: "May 2023 – August 2023",
      description: "Software Developer Intern at Computer Ways",
    },
    {
      period: "2018 - 2024",
      description: "BSc Computer Science, Maseno University — Upper Division",
    },
    {
      period: "2023 - 2024",
      description: "Cloud and Network Security, Cyber Shujaa — Excellent",
    },
  ],
  cards: [
    {
      title: "Education",
      text: "BSc Computer Science · Maseno University",
      subtext: "2018–2024 · Second Class Honours, Upper Division",
      highlight: "Upper Division",
    },
    {
      title: "Certifications",
      text: "PLP Software Development · Cloud & Network Security",
      subtext: "Cybersecurity Essentials · Linux Foundation LFS250 · AWS Cloud Practitioner (Andela)",
      highlight: "5 credentials",
    },
    {
      title: "Community",
      text: "Volunteer Software Developer & Mentor",
      subtext: "Generous Givers Family · 2023–Present · KICTANet · Computer Society of Kenya · Open source on GitHub",
      highlight: "Mentoring & service",
    },
  ],
} as const;

export const navItems = ["About", "Experience", "Projects", "Skills", "Contact"] as const;

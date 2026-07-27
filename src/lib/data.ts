export interface Project {
  title: string;
  description: string;
  technologies: string[];
  period: string;
  type: string;
  liveLink: string;
  githubLink: string;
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
  skills: string[];
  color: "blue" | "purple" | "green" | "red";
}

export const personalInfo = {
  name: "Teddy Anangwe",
  titles: [
    "Frontend Software Developer",
    "Backend Software Developer",
    "Cybersecurity Enthusiast",
  ],
  bio: `Full-Stack Software Developer with a strong focus on front-end development, REST APIs, and database management. Proven ability to enhance application performance and scalability within Agile environments. Delivers high-quality, reliable solutions through rigorous testing, efficient problem-solving, and a commitment to best development practices.`,
  email: "teddyanangwe@gmail.com",
  phone: "+254 746 711 570",
  phoneRaw: "+254746711570",
  github: "https://github.com/Scylla34",
  linkedin: "https://linkedin.com/in/teddy-anangwe",
  whatsapp: "https://wa.me/254746711570",
  location: "Nairobi, Kenya",
  resumePath: "/resume/teddy_anangwe.pdf",
  stats: {
    projects: "3+",
    experience: "2+",
    certifications: "4+",
  },
} as const;

export const projects: Project[] = [
  {
    title: "Insuremaster",
    description:
      "A comprehensive system that automates operational processes for bancassurance operations to achieve significant productivity improvement and minimise human intervention.",
    technologies: ["Java 21 SpringBoot", "Next.js", "Tailwind CSS", "PostgreSQL"],
    period: "April 2025",
    type: "Enterprise Solution",
    liveLink: "#",
    githubLink: "#",
  },
  {
    title: "Generous Givers Family ERP",
    description:
      "A comprehensive system built using modern frameworks that manages the operations of the Generous Givers Family organization.",
    technologies: ["Angular", "Node.js", "PostgreSQL", "Java 21 SpringBoot"],
    period: "January 2026",
    type: "Full Stack Application",
    liveLink: "https://generousgiversfamily.netlify.app",
    githubLink: "#",
  },
  {
    title: "EduEdge (Homework Helper)",
    description:
      "A comprehensive modern system that employs AI prompts to help busy parents with their children's homework.",
    technologies: ["Angular", "Node.js", "MongoDB", "Bootstrap"],
    period: "November 2024",
    type: "AI-Powered Application",
    liveLink: "https://eduedge.netlify.app",
    githubLink: "https://github.com/scylla8434/homeworkHelper",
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
      "Conducted full-stack software development for Bancassurance platform using Java SpringBoot and Next.js",
      "Integrated RESTful APIs to enhance application functionality and user experience",
      "Developed front-end components with Next.js and Tailwind CSS",
      "Implemented unit tests to boost code reliability and minimize production bugs",
      "Optimized application architecture for improved scalability and performance",
      "Collaborated with cross-functional teams to design effective user interfaces",
      "Participated in Agile processes, contributing to sprint planning and daily stand-ups",
      "Reviewed code to ensure the quality and maintainability of software components",
    ],
  },
  {
    title: "ICT Instructor",
    company: "Highridge International",
    location: "Nairobi, Kenya",
    period: "June 2025 - November 2025",
    type: "Full-time",
    responsibilities: [
      "Created instructional materials for IT courses at Highridge International",
      "Delivered engaging lectures on software development and programming concepts",
      "Mentored students in project development and effective problem-solving techniques",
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
      "Built backend applications with Java Spring Boot to ensure efficient data processing",
      "Developed and tested software applications leveraging Java Spring Boot for robustness",
      "Integrated third-party APIs to enhance application functionality and improve user experience",
      "Collaborated on design, coding, and debugging tasks with team members to optimize outcomes",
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
      "Executed frontend software development projects utilizing ReactJS",
      "Installed and configured software packages, including Windows and Microsoft Office",
      "Performed CCTV installation to enhance security measures",
      "Configured networks while ensuring general preventive maintenance for optimal performance",
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend Development",
    skills: ["React", "Angular", "TypeScript", "JavaScript", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS"],
    color: "blue",
  },
  {
    name: "Backend Development",
    skills: ["Java SpringBoot", "Node.js", "PHP", "Laravel", "REST APIs"],
    color: "purple",
  },
  {
    name: "Database & Tools",
    skills: ["MySQL", "PostgreSQL", "MongoDB", "Oracle", "Git", "MS Azure", "Figma"],
    color: "green",
  },
  {
    name: "Cybersecurity",
    skills: ["Penetration Testing", "VAPT", "Network Security", "Cybersecurity Essentials"],
    color: "red",
  },
];

export const aboutContent = {
  subtitle: "From Foundation to Innovation",
  paragraphs: [
    "My journey in software development began with intensive training at Cyber Shujaa, where I mastered full-stack development and cybersecurity practices. This foundation prepared me to tackle real-world challenges in software engineering and security implementation.",
    "Starting as an intern at Computer Ways, I gained practical experience developing backend systems with PHP, MySQL, PostgreSQL, MongoDB, and Oracle, while also working on frontend projects using ReactJS. This hands-on experience solidified my understanding of full-stack development and taught me the importance of building robust, scalable solutions.",
    "Today at E&M Technology House, I specialize in full-stack software development for enterprise Bancassurance platforms, integrating RESTful APIs, optimizing application architecture, and delivering high-quality solutions through Agile methodologies. Beyond my technical work, I\u2019m passionate about giving back to the community as a proud member of the Generous Givers Family, supporting disadvantaged and vulnerable children.",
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

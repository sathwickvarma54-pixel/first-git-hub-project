// ============================================================
// portfolioData.js — Centralized configuration for M. Sathwick Varma's Portfolio
// All external links, personal info, and content in one place.
// Update this file to change any content across the entire site.
// ============================================================
export const personalInfo = {
  name: "M. Sathwick Varma",
  firstName: "Sathwick",
  brandName: "Sathwick Varma",
  title: "Full-Stack Developer & AI Engineer",
  location: "Visakhapatnam, Andhra Pradesh, India",
  phone: "+91 6301799946",
  emails: {
    primary: "sathwickvarma54@gmail.com",
    secondary: "",
  },
  summary:
    "Results-driven B.Tech first-year student specializing in Computer Science and Design (CSD) with hands-on experience in Full-Stack Web Development, AI-powered applications, and freelance client projects. Passionate about building scalable software solutions, solving real-world problems through AI, and continuously expanding technical skills.",
  resumeUrl: "/Sathwick_Varma_Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/cmeesla-sudo",
  linkedin: "https://www.linkedin.com/in/sathwick-varma-b02207371/",
  instagram: "",
  website: "https://faxtechindia.com",
};

export const heroContent = {
  greeting: "Hi, I'm Sathwick Varma",
  titleHighlight: "Full-Stack Developer & AI Engineer",
  subtitle:
    "Building AI-powered applications and responsive, user-centric web experiences.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:sathwickvarma54@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello Sathwick Varma,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Sathwick_Varma_Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `I am a results-driven B.Tech student specializing in <strong>Computer Science and Design (CSD)</strong> at NIAT in collaboration with NSRIT Autonomous. With hands-on experience in Full-Stack Web Development, AI-powered applications, and freelance projects, I enjoy building scalable and responsive digital products. I collaborate with clients, deliver end-to-end web applications, and actively participate in hackathons. My passion is to bridge software engineering with Artificial Intelligence to solve real-world problems and drive innovation.`,
  techStack: ["React.js", "Python & AI", "Full-Stack"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world applications",
  description:
    "I follow a structured, creative, and highly technical approach to turn ideas into robust applications.",
  cards: [
    {
      number: "01",
      title: "Research",
      text: "I start by understanding goals, user requirements, and technical constraints to lay a rock-solid foundation for the project.",
    },
    {
      number: "02",
      title: "Design",
      text: "Crafting clean architecture, intuitive interfaces, and pixel-perfect layouts that guarantee an engaging and accessible user experience.",
    },
    {
      number: "03",
      title: "Develop",
      text: "Building scalable backends and responsive frontends using modern tech stacks and best practices.",
    },
    {
      number: "04",
      title: "Deploy",
      text: "Rigorous testing, performance optimization, and seamless deployment to cloud infrastructure, followed by ongoing support.",
    },
  ],
  endText: "Ready to ship!",
};

export const technicalSkills = {
  categories: [
    {
      title: "Programming Languages",
      skills: [
        { name: "Python", level: 90 },
        { name: "JavaScript", level: 85 },
        { name: "C", level: 80 },
        { name: "SQL", level: 75 }
      ]
    },
    {
      title: "Frontend",
      skills: [
        { name: "React.js", level: 85 },
        { name: "HTML5", level: 90 },
        { name: "CSS3", level: 85 },
        { name: "Responsive Web Design", level: 90 }
      ]
    },
    {
      title: "Backend & Databases",
      skills: [
        { name: "Firebase", level: 80 },
        { name: "REST APIs", level: 80 },
        { name: "MongoDB (Basic)", level: 70 },
        { name: "SQL (Basic)", level: 70 }
      ]
    },
    {
      title: "AI & Emerging Tech",
      skills: [
        { name: "Generative AI", level: 85 },
        { name: "Prompt Engineering", level: 90 },
        { name: "AI-Assisted Development", level: 90 },
        { name: "LLM Applications", level: 80 }
      ]
    },
    {
      title: "Tools & Platforms",
      skills: [
        { name: "Git & GitHub", level: 85 },
        { name: "VS Code", level: 90 },
        { name: "Vercel", level: 85 },
        { name: "Netlify", level: 80 },
        { name: "Postman", level: 80 }
      ]
    }
  ]
};

export const contentCreation = {
  badge: "Achievements",
  heading: "Technical Achievements & Focus",
  description: "Highlights of my journey in AI, hackathons, and software engineering.",
  categories: [
    {
      title: "AI & Full-Stack Projects",
      description: "Built multiple AI and Full-Stack projects solving modern problems.",
      stats: "Built Projects",
      icon: "💻"
    },
    {
      title: "Hackathons & Workshops",
      description: "Participated in technical workshops and hackathons like Base44.",
      stats: "Participated",
      icon: "🏆"
    },
    {
      title: "Freelance & Consulting",
      description: "Delivered commercial-grade solutions for clients as a freelance developer.",
      stats: "Delivered",
      icon: "🚀"
    },
    {
      title: "Continuous Learning",
      description: "First-year student learning GenAI, Prompt Engineering, and scalable backends.",
      stats: "Learning",
      icon: "📚"
    }
  ]
};

export const leadershipList = [
  {
    title: "Hack the Human Signal - AI Workshop Facilitator",
    description: "Conducted AI awareness workshops for government school students, introducing Artificial Intelligence concepts and practical applications.",
    role: "Facilitator",
    badge: "AI Workshop"
  },
  {
    title: "Base44 Hackathon",
    description: "Designed and developed a functional web application prototype within a 24-hour hackathon, demonstrating rapid prototyping, teamwork, and problem-solving.",
    role: "Participant",
    badge: "Hackathon"
  },
  {
    title: "Autonomous Vehicles Workshop",
    description: "Gained practical exposure to autonomous driving technologies, sensor fusion, computer vision, and real-time decision-making systems.",
    role: "Attendee",
    badge: "Workshop"
  },
  {
    title: "Gesture Technology Workshop (NIAT)",
    description: "Explored gesture recognition systems, human-computer interaction (HCI), and their applications in modern smart technologies.",
    role: "Attendee",
    badge: "Workshop"
  }
];

export const internshipsList = []; // Kept empty as user has no internships listed

export const softSkillsList = [
  { name: "Team Collaboration", icon: "🤝", desc: "Collaborating across fields, building solutions, and engineering code in sync." },
  { name: "Problem Solving", icon: "🧩", desc: "Breaking down complex engineering tasks into clean, logical, and modular pieces." },
  { name: "Communication", icon: "💬", desc: "Clear, concise, and structured interactions in both business and technical contexts." },
  { name: "Leadership", icon: "👑", desc: "Guiding teams, managing tasks, and driving project completion with shared vision." },
  { name: "Adaptability", icon: "🌟", desc: "Quick to pick up new frameworks, APIs, and AI-assisted development tools." },
  { name: "Time Management", icon: "⏰", desc: "Balancing B.Tech studies, freelance project delivery, and hackathon participation." },
  { name: "Client Communication", icon: "🗣️", desc: "Translating client business requirements into functional website features." },
  { name: "Self-Directed Learning", icon: "📚", desc: "Proactively researching and mastering prompt engineering, LLMs, and new libraries." }
];

export const projects = [
  {
    id: "fabx-technologies",
    number: "01",
    badge: "🚀 Freelance Client Project",
    title: "fabX Technologies Website",
    description:
      "Designed and developed a modern, fully responsive business website for fabX Technologies, translating client requirements into a polished digital presence. Implemented clean UI/UX, responsive layouts, performance optimization, and production deployment to enhance the company's online brand and user experience.",
    techTags: ["React.js", "JavaScript", "HTML5", "CSS3", "Vercel"],
    links: {
      github: "https://github.com/cmeesla-sudo",
      demo: "https://faxtechindia.com",
    },
    isFlagship: true,
    image: "fabx-innovations.png"
  },
  {
    id: "sri-venkateswara-kirana-store",
    number: "02",
    badge: "🏪 Local Business Project",
    title: "Sri Srinivasa Kirana Store",
    description:
      "Designed and developed a modern, responsive website for Sri Srinivasa Kirana Store, enabling the local business to establish a professional online presence, showcase products, and improve customer engagement.",
    techTags: ["React.js", "HTML5", "CSS3", "JavaScript", "Vercel"],
    links: {
      github: "https://github.com/cmeesla-sudo/sri-srinivasa-kirana-store",
      demo: "https://github.com/cmeesla-sudo/sri-srinivasa-kirana-store",
    },
    isFlagship: false,
    image: "sri-venkateswara-kirana-store.png"
  },
  {
    id: "sri-venkateswara-engineering-works",
    number: "03",
    badge: "🛠️ Local Business Project",
    title: "Sri Venkateswara Engineering Works",
    description:
      "Designed and developed the official business website for Sri Venkateswara Engineering Works, showcasing high-precision custom parts, heavy fabrication, machining, and industrial lathe works.",
    techTags: ["Next.js", "React.js", "Tailwind CSS", "Framer Motion"],
    links: {
      github: "https://github.com/cmeesla-sudo",
      demo: "https://srivenkateswaraeng.com/",
    },
    isFlagship: false,
    image: "sri-venkateswara-engineering-workshop.png"
  }
];

export const certificates = {
  featured: [
    {
      name: "Hack the Human Signal - AI Workshop Facilitator",
      issuer: "AI Workshop",
      icon: "🧠",
    },
    {
      name: "Base44 Hackathon Winner / Participant",
      issuer: "Base44",
      icon: "🏆",
    },
    {
      name: "Autonomous Vehicles Workshop Certificate",
      issuer: "Workshop",
      icon: "🚗",
    },
    {
      name: "Gesture Technology Workshop (NIAT)",
      issuer: "NIAT Workshop",
      icon: "🖐️",
    },
  ],
  viewAllUrl: "/Certificates.jpg",
};

export const education = {
  degree: "Bachelor of Technology (B.Tech)",
  institution: "Computer Science & Design (CSD)",
  cgpa: "First-Year Student",
  graduation: "2029",
  twelfth: "Class XII - MPC (Science) | Sri Chaitanya Junior College",
  tenth: "Class X - Secondary Education",
};

export const footerContent = {
  taglines: [
    "Full-Stack Developer & AI Engineer",
    "B.Tech CSD Student",
    "Building AI-powered web applications",
  ],
  credential: "B.Tech CSD",
  copyright: `© ${new Date().getFullYear()} M. Sathwick Varma | Built with React`,
};

export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};

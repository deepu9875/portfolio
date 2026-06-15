import { Project, EducationItem, Skill, ExperienceItem, CertificationItem, AchievementItem } from './types';

export const PERSONAL_INFO = {
  fullName: "Siyyadri VVNSS Deepika Chandrika",
  title: "Computer Science & Artificial Intelligence Undergraduate",
  avatar: "https://files.catbox.moe/s8xcw9.jpeg",
  location: "Visakhapatnam, Andhra Pradesh, India",
  email: "siyyadrichandrikadeepika@gmail.com",
  phone: "+91 7989239285",
  nationality: "Indian",
  languages: ["English", "Hindi", "Telugu"],
  interests: ["Reading", "Dancing", "Music", "Technology"],
  aboutText: "I am a B.Tech Computer Science and Artificial Intelligence student at Vignan's Institute of Engineering for Women, Visakhapatnam. I am passionate about Artificial Intelligence, Machine Learning, Computer Vision, and Web Development. I enjoy solving real-world problems through innovative technology and continuously improving my technical skills.",
  taglines: [
    "AI Enthusiast",
    "Python Developer",
    "Machine Learning Learner",
    "Web Developer",
    "Problem Solver"
  ],
  socials: {
    linkedin: "https://linkedin.com/in/deepika-chandrika-siyyadri", // placeholder pattern
    github: "https://github.com/Deepikachandrikas", // placeholder pattern
    email: "mailto:siyyadrichandrikadeepika@gmail.com"
  },
  stats: {
    projectsCompleted: 6,
    certificationsEarned: 7,
    hackathonsParticipated: 2,
    internshipsCompleted: 1
  }
};

export const PROJECTS: Project[] = [
  // AI & Academic Projects
  {
    id: "ai-attendance",
    title: "AI-Based Automated Attendance System",
    category: "ai",
    categoryLabel: "Artificial Intelligence & Computer Vision",
    description: "Developed a real-time face recognition attendance system using Python and OpenCV that automates attendance tracking seamlessly, reducing manual overhead and proxy attendance.",
    techStack: ["Python", "OpenCV", "Computer Vision", "Tkinter", "CSV Logging"],
    features: ["Face Detection", "Real-time Verification", "Automated Attendance Logs"],
    github: "https://github.com/Deepikachandrikas/ai-attendance-system",
    image: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "eco-bloom",
    title: "Eco Bloom – Smart Urban Greenery Planner",
    category: "ai",
    categoryLabel: "Sustainability & Smart City Solutions",
    description: "A prototype application for sustainable urban planning featuring smart soil detection and intelligent plant recommendations based on geographic parameters and soil health.",
    techStack: ["Python", "Machine Learning", "Scikit-Learn", "Data Analysis", "React"],
    features: ["Soil Analysis", "Plant Recommendation Engine", "Smart Green Mapping Visualization"],
    github: "https://github.com/Deepikachandrikas/eco-bloom",
    image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "sun-saver",
    title: "Sun Saver – Solar Energy Awareness Initiative",
    category: "ai",
    categoryLabel: "Web Development & Sustainability",
    description: "A web-based interactive application that calculates monthly and yearly solar energy usage and helps homeowners estimate cost benefits and carbon offset to promote renewable energy adoption.",
    techStack: ["React", "HTML5", "CSS3", "JavaScript (ES6)", "Tailwind CSS"],
    features: ["Solar Energy Calculator", "Usage Analysis", "Interactive Awareness Dashboard"],
    github: "https://github.com/Deepikachandrikas/sun-saver",
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=600"
  },

  // Live Web Development Projects
  {
    id: "movie-events",
    title: "🎬 Movie Events & Tickets",
    category: "web",
    categoryLabel: "Business Website",
    description: "A modern business website for browsing and booking movie-related events, premier ticket bookings, and tailored viewing services with interactive seat previews.",
    techStack: ["React", "Tailwind CSS", "Motion", "Vite", "Lucide Icons"],
    features: ["Responsive Grid Design", "Professional Interactive UI", "Dynamic Event Showcase", "Full Service Information", "Integrated Booking Contact Section"],
    liveDemo: "https://movie-events.vercel.app/",
    github: "https://github.com/Deepikachandrikas/movie-events",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "sat-stores",
    title: "🛍 SAT Stores",
    category: "web",
    categoryLabel: "E-Commerce Website",
    description: "An Indian e-commerce platform showcasing regional ethnic wear, clothing catalogs, and lifestyle items, providing users with a premium, friction-free shopping visual experience.",
    techStack: ["React", "Vite", "Tailwind CSS", "Framer Motion", "State Management"],
    features: ["Detailed Product Catalog", "Intuitive Category Filtering", "Indian Currency (₹) Conversions", "Responsive Shopping Cart UI", "Special Offers Section"],
    liveDemo: "https://sat-stores.vercel.app",
    github: "https://github.com/Deepikachandrikas/sat-stores",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "luxecare",
    title: "✨ LuxeCare",
    category: "web",
    categoryLabel: "Healthcare & Beauty Website",
    description: "A premium beauty, dermatology advice, and personal care website designed with elegant aesthetics, showcasing custom beauty routines, treatment packages, and expert skin care plans.",
    techStack: ["React", "Tailwind CSS", "Lucide Icons", "Vite", "Motion/react"],
    features: ["Highly Elegant Modern UI/UX", "Service & Treatment Showcase", "Interactive Product Cards", "Fully Responsive Layout", "Custom Skincare Selector Widget"],
    liveDemo: "https://luxecare-peach.vercel.app",
    github: "https://github.com/Deepikachandrikas/luxecare",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=600"
  }
];

export const EDUCATION: EducationItem[] = [
  {
    id: "btech",
    degree: "B.Tech",
    institution: "Vignan's Institute of Engineering for Women",
    field: "Computer Science and Artificial Intelligence",
    period: "2023 - Present",
    score: "7.67",
    scoreType: "CGPA"
  },
  {
    id: "intermediate",
    degree: "Intermediate",
    institution: "Narayana Junior College",
    field: "MPC (Maths, Physics, Chemistry)",
    period: "2021 - 2023",
    score: "790 / 1000",
    scoreType: "Marks"
  },
  {
    id: "ssc",
    degree: "SSC (Class X)",
    institution: "Priyanka's Vidyodaya High School",
    period: "2020 - 2021",
    score: "600 / 600",
    scoreType: "Marks"
  }
];

export const SKILLS: Skill[] = [
  // Programming
  { name: "Python", category: "programming", level: 90 },
  { name: "C Language", category: "programming", level: 75 },
  
  // AI & Data Science
  { name: "Machine Learning", category: "ai_ds", level: 85 },
  { name: "OpenCV (Computer Vision)", category: "ai_ds", level: 80 },
  { name: "Data Analysis", category: "ai_ds", level: 85 },
  { name: "NumPy & Pandas", category: "ai_ds", level: 88 },

  // Web Development
  { name: "HTML5 & CSS3", category: "web_dev", level: 92 },
  { name: "JavaScript (ES6+)", category: "web_dev", level: 82 },
  { name: "React.js", category: "web_dev", level: 80 },
  { name: "Tailwind CSS", category: "web_dev", level: 90 },

  // Core Concepts
  { name: "Data Structures", category: "concepts", level: 80 },
  { name: "Algorithms", category: "concepts", level: 78 },
  { name: "Problem Solving", category: "concepts", level: 85 },

  // Soft Skills
  { name: "Communication", category: "soft_skills", level: 90 },
  { name: "Teamwork & Collaboration", category: "soft_skills", level: 92 },
  { name: "Adaptability", category: "soft_skills", level: 88 }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "ai-intern",
    role: "Virtual AI Intern",
    company: "Data Valley",
    period: "June 2024 - August 2024", // Fits the student's timeline
    responsibilities: [
      "Studied core AI fundamentals, state-space search architectures, and heuristic designs.",
      "Built clean Machine Learning models utilizing regression, classification, and neural pipelines using Python.",
      "Undertook concrete model development and optimization sequences using Scikit-Learn.",
      "Created and conceptualized real-world practical AI applications including automated vision tracking prototypes."
    ]
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "cert-ai-intern",
    title: "AI Internship Certification",
    organization: "Data Valley",
    year: "2024",
    featured: true
  },
  {
    id: "cert-accenture",
    title: "AI ASCEND",
    organization: "Accenture",
    year: "2024",
    featured: true
  },
  {
    id: "cert-fullstack",
    title: "Full Stack Development Certification",
    organization: "Board of Appraisals / Tech Partner",
    year: "2024"
  },
  {
    id: "cert-infosys",
    title: "Infosys Springboard Certification",
    organization: "Infosys Springboard",
    year: "2023"
  },
  {
    id: "cert-java-react-ai",
    title: "Java Full Stack with React JS & AI",
    organization: "Accredited Training Initiative",
    year: "2024",
    featured: true
  },
  {
    id: "cert-google-wow",
    title: "Google WOW Hackathon Certificate of Participation",
    organization: "Google Developer Groups (GDG)",
    year: "2024",
    featured: true
  },
  {
    id: "cert-ideathon",
    title: "College Ideathon Finalist Award",
    organization: "VIGNAN'S Institute of Engineering for Women",
    year: "2023",
    featured: true
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ach-google-wow",
    title: "24-Hour Google WOW Hackathon Participant",
    description: "Collaborated in an intense 24-hour sprint designing responsive high-accessibility solution maps and pitching to a panel of expert engineers.",
    iconType: "zap"
  },
  {
    id: "ach-ideathon",
    title: "College Ideathon Winner",
    description: "Awarded top honors for an innovative solution combining green sustainability indices with modern soil sensory metrics.",
    iconType: "trophy"
  },
  {
    id: "ach-workshops",
    title: "Technical Workshops Leader",
    description: "Participated and moderated multiple on-campus workshops for OpenCV computer vision applications and Web UI structures.",
    iconType: "rocket"
  },
  {
    id: "ach-internship",
    title: "AI Internship Success",
    description: "Successfully applied academic Machine Learning concepts into functional test-bed models for predicting soil nutrient scores.",
    iconType: "award"
  },
  {
    id: "ach-learning",
    title: "Continuous Learning Journey",
    description: "Earned 5+ major computer science micro-credentials from Infosys Springboard, Accenture, and other tech academies.",
    iconType: "star"
  }
];

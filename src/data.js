
// ─────────────────────────────────────────────────────────────
// Personal Portfolio Data - Sakthi Sundar Ilango Kuntavai
// Replace only the fields marked with TODO.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Sakthi Sundar Ilango Kuntavai",
  headline: "Software Systems Student | Aspiring AI & Software Engineer",
  tagline:
    "Building intelligent software solutions through AI, full-stack development, and research-driven innovation.",

  location: "Coimbatore, Tamil Nadu, India",

  email: "sakthidilan2008@gmail.com",
  phone: "+91 88075 26296",

  github: "https://github.com/sakthidilan2008-netizen/git",

  linkedin: "https://www.linkedin.com/in/sakthi-sundar-ilango-kuntavai-57a92037a/",

  resumeUrl: "/Sakthi_Sundar_ATS_Resume.pdf",

  avatar: "/sakthisundar.jpeg",
};

export const about = {
  story:
    "I am an Integrated M.Sc. Software Systems student at Coimbatore Institute of Technology with a passion for Artificial Intelligence, Software Engineering, and impactful technology. I enjoy solving real-world problems through software, building scalable applications, and continuously learning emerging technologies. My long-term goal is to contribute to cutting-edge research while developing innovative software solutions that create meaningful impact.",

  mission:
    "To develop intelligent and impactful software that improves people's lives while contributing to research in Artificial Intelligence and Software Systems.",

  funFacts: [
    "Member of GDG CIT Emerging Tech Team.",
    "Interested in AI research, hackathons, and full-stack development.",
    "Aspiring to pursue higher studies and research at leading global universities.",
  ],

  timeline: [
    {
      year: "2024",
      label: "Completed Higher Secondary Education",
    },
    {
      year: "2025",
      label: "Joined Integrated M.Sc. Software Systems at Coimbatore Institute of Technology",
    },
    {
      year: "2026",
      label: "Active in GDG CIT, Hackathons, and AI Projects",
    },
  ],
};

export const education = [
  {
    school: "Coimbatore Institute of Technology",
    degree: "Integrated M.Sc. Software Systems",
    period: "2025 - Present",
    gpa: "CGPA: 9.38",

    coursework: [
      "Programming in C",
      "Data Structures",
      "Object Oriented Programming",
      "Database Systems",
      "Digital Systems",
      "Web Technologies",
      "Operating Systems",
      "Software Engineering",
    ],

    achievements: [
      "Maintaining an excellent academic record.",
      "Participating in technical clubs and hackathons.",
    ],
  },

  {
    school: "Suguna PIPS School",
    degree: "CBSE Higher Secondary",

    period: "2023 - 2025",

    gpa: "414/500",

    coursework: [],

    achievements: [
      "Cultural Secretary (2023-2024)",
      "Led multiple school cultural events.",
    ],
  },
];

export const skills = {
  "Programming Languages": [
    { name: "C", level: 90 },
    { name: "C++", level: 80 },
    { name: "Python", level: 85 },
    { name: "Java", level: 75 },
    { name: "JavaScript", level: 80 },
  ],

  Frameworks: [
    { name: "React", level: 75 },
    { name: "Node.js", level: 70 },
    { name: "Bootstrap", level: 85 },
  ],

  "Web Development": [
    { name: "HTML", level: 95 },
    { name: "CSS", level: 90 },
    { name: "JavaScript", level: 80 },
    { name: "React", level: 75 },
  ],

  "AI / ML": [
    { name: "OpenCV", level: 75 },
    { name: "Machine Learning", level: 70 },
    { name: "Computer Vision", level: 70 },
  ],

  "Data Science": [
    { name: "Python", level: 80 },
    { name: "Pandas", level: 75 },
    { name: "NumPy", level: 70 },
  ],

  Cloud: [
    { name: "GitHub", level: 85 },
  ],

  Databases: [
    { name: "MySQL", level: 80 },
    { name: "SQL", level: 85 },
  ],

  Tools: [
    { name: "Git", level: 80 },
    { name: "VS Code", level: 95 },
    { name: "Figma", level: 65 },
    { name: "OpenCV", level: 75 },
  ],

  "Soft Skills": [
    { name: "Leadership", level: 95 },
    { name: "Communication", level: 90 },
    { name: "Problem Solving", level: 95 },
    { name: "Teamwork", level: 90 },
  ],
};

export const projects = [
  {
    title: "RoadSense",
    category: "AI/ML",

    image: null,

    description:
      "AI-powered road damage detection and reporting system using Computer Vision.",

    features: [
      "Road damage detection",
      "GPS location reporting",
      "Google Sheets integration",
      "Email notifications",
    ],

    tech: [
      "Python",
      "OpenCV",
      "JSON",
      "Google Sheets API",
    ],

    challenges:
      "Improving detection accuracy under varying lighting conditions.",

    impact:
      "Selected among the Top 20 teams during a hackathon pitch.",

    github: "",

    demo: "",
  },

  {
    title: "Disaster Resource Management System",

    category: "Web",

    image: null,

    description:
      "A web platform that optimizes disaster response using advanced data structures and algorithms.",

    features: [
      "Resource allocation",
      "Volunteer management",
      "Disaster dashboard",
    ],

    tech: [
      "React",
      "Node.js",
      "JavaScript",
      "DSA",
    ],

    challenges:
      "Efficient resource optimization using graph algorithms.",

    impact:
      "Designed as a scalable emergency response platform.",

    github: "",

    demo: "",
  },

  {
    title: "Portfolio Website",

    category: "Web",

    image: null,

    description:
      "Personal portfolio showcasing projects, skills, achievements, and research interests.",

    features: [
      "Dark Mode",
      "Responsive Design",
      "Interactive UI",
    ],

    tech: [
      "React",
      "Tailwind CSS",
      "Framer Motion",
    ],

    challenges:
      "Creating a clean and modern user experience.",

    impact:
      "Professional online presence for internships and research opportunities.",

    github: "",

    demo: "",
  },
];

export const projectCategories = [
  "All",
  "Web",
  "AI/ML",
];

export const experience = [
  {
    role: "Emerging Tech Team Member",
    org: "GDG CIT",

    period: "2026 - Present",

    type: "Leadership",

    summary:
      "Contributing to technical events, workshops, and community initiatives.",
  },

  {
    role: "Hackathon Participant",

    org: "RoadSense Project",

    period: "2026",

    type: "Project",

    summary:
      "Developed an AI-based road damage detection system using Computer Vision.",
  },
];

export const achievements = [
  {
    title: "CGPA 9.38",
    org: "Coimbatore Institute of Technology",
    year: "2026",
  },

  {
    title: "Top 20 Hackathon Pitch",
    org: "RoadSense",
    year: "2026",
  },

  {
    title: "Cultural Secretary",
    org: "Suguna PIPS School",
    year: "2024",
  },
];

export const research = {
  interests: [
    "Artificial Intelligence",
    "Computer Vision",
    "Software Engineering",
    "Machine Learning",
  ],

  publications: [],

  ongoing:
    "Exploring AI-driven solutions for smart infrastructure and intelligent transportation systems.",

  goals:
    "Pursue research opportunities at leading universities while contributing to impactful AI and software engineering innovations.",
};

export const testimonials = [];

export const blogPosts = [];

export const nav = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Research", href: "#research" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];


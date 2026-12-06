export type Project = {
  title: string;
  description: string;
  tech: string[];
  icon: string;
  color: string;
  github?: string;
  live?: string;
};

export type Experience = {
  role: string;
  company: string;
  location?: string;
  period: string;
  summary: string;
  highlights: string[];
  tags: string[];
  icon: "work" | "intern";
};

export type SkillCategory = {
  title: string;
  icon: "code" | "brain" | "database" | "tools";
  skills: { name: string; level: number }[];
};

export const portfolioData = {
  name: "Thrusha S Shetty",
  firstName: "Thrusha",
  lastName: "S Shetty",
  title: "AI/ML Engineer",
  tagline: "Building intelligent, data-driven solutions that turn real-world problems into impactful products.",
  heroSpecialties: [
    "Machine Learning",
    "Deep Learning & CNNs",
    "RAG Applications",
    "Full-Stack Development",
  ],
  heroDomains: [
    { label: "AI / ML", icon: "brain" as const },
    { label: "Data", icon: "data" as const },
    { label: "Web", icon: "web" as const },
  ],
  about: {
    headline: "AI/ML Engineer crafting practical, human-centered intelligent systems.",
    paragraphs: [
      "I'm an AI/ML Engineer with 1+ year of experience building machine learning and data-driven solutions at Clove Technologies. I enjoy taking ideas from problem to production—understanding client needs, shaping the right approach, and delivering models and applications that create real business value.",
      "My work spans training and deploying ML models, building RAG-based applications for context-aware information retrieval, and developing full-stack web experiences. I also build agentic AI workflows—specifically autonomous, multimodal systems for document processing, image analysis, and automated data extraction—that can reason, use tools, and handle complex tasks end-to-end. With a strong foundation in Computer Science & Engineering and a curiosity for emerging tech, I thrive in collaborative environments where I can learn fast and solve meaningful problems.",
    ],
    traits: [
      { icon: "spark" as const, label: "Solution-Oriented" },
      { icon: "users" as const, label: "Client-Focused" },
      { icon: "rocket" as const, label: "Fast Learner" },
    ],
    quote:
      "\"Driven by curiosity, grounded in impact — I build AI that makes a difference.\"",
    photo: `${import.meta.env.BASE_URL}profile.jpg`,
  },
  projects: [
    {
      title: "CNN-Based Osteoporosis Detection",
      description:
        "Deep learning model that detects osteoporosis from X-ray images using VGG & ResNet architectures, offering a cost-effective, non-invasive diagnostic aid.",
      tech: ["Python", "TensorFlow", "Keras", "CNN", "VGG", "ResNet"],
      icon: "scan",
      color: "#a855f7",
    },
    {
      title: "Beary Language Translator",
      description:
        "A language translation tool for Beary ↔ English built on a custom dataset, helping preserve cultural heritage through a simple, user-friendly interface.",
      tech: ["HTML", "CSS", "JavaScript", "Python"],
      icon: "languages",
      color: "#ec4899",
    },
    {
      title: "Phonetics Learning Website",
      description:
        "Responsive platform that helps users understand phonetics and pronunciation through a clean, intuitive UI designed for accessibility.",
      tech: ["HTML", "CSS", "JavaScript"],
      icon: "audio",
      color: "#22d3ee",
    },
    {
      title: "Ham Signals Platform",
      description:
        "Interactive learning tool for Morse code and voice signals, enabling users to explore and understand different communication signal types.",
      tech: ["HTML", "CSS", "JavaScript"],
      icon: "radio",
      color: "#818cf8",
    },
    {
      title: "Hotel Management System",
      description:
        "A streamlined system to manage room bookings, check-in/check-out, and availability with a simple, efficient interface for hotel operations.",
      tech: ["Java"],
      icon: "hotel",
      color: "#f472b6",
    },
    {
      title: "Call Sign Information Website",
      description:
        "Interactive platform to explore international call signs, focused on structured data presentation and smooth user navigation.",
      tech: ["HTML", "CSS", "JavaScript"],
      icon: "globe",
      color: "#38bdf8",
    },
  ] as Project[],
  experience: [
    {
      role: "AI/ML Engineer",
      company: "Clove Technologies Pvt. Ltd.",
      period: "August 2025 – Present",
      summary:
        "Building and delivering machine learning solutions across multiple client projects, from data preparation to model deployment and demos.",
      highlights: [
        "Worked on multiple AI/ML projects simultaneously, managing deadlines and deliverables.",
        "Built and trained machine learning models tailored to project requirements.",
        "Developed RAG-based applications for information retrieval and context-aware responses.",
        "Collaborated with clients to understand needs and delivered clear, impactful demos.",
      ],
      tags: ["Python", "Machine Learning", "RAG", "Data Analysis", "Client Delivery"],
      icon: "work",
    },
    {
      role: "Full Stack Developer Intern",
      company: "Varcons Technologies Pvt. Ltd.",
      period: "February 2025 – May 2025",
      summary:
        "Built a Smart Attendance and Payroll Adjustment System as a full-stack web application.",
      highlights: [
        "Developed a full-stack web app using React.js, Node.js, and SQL.",
        "Built responsive UI and integrated backend APIs.",
        "Implemented core features like onboarding, attendance, and payroll processing.",
      ],
      tags: ["React.js", "Node.js", "SQL", "REST APIs"],
      icon: "intern",
    },
    {
      role: "Web Development Intern",
      company: "Centre for Design, NITK Surathkal",
      period: "October 2023 – November 2023",
      summary:
        "Developed responsive web applications as part of a hands-on internship at NITK Surathkal.",
      highlights: [
        "Developed responsive web applications using HTML, CSS, and JavaScript.",
        "Built a functional website as part of the internship project.",
      ],
      tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
      icon: "intern",
    },
  ] as Experience[],
  education: [
    {
      degree: "Bachelor of Engineering – Computer Science & Engineering",
      institution: "Mangalore Institute of Technology & Engineering",
      period: "2021 – 2025",
      score: "CGPA: 8.1",
    },
    {
      degree: "Pre-University (Science)",
      institution: "Poornaprajna PU College, Admar",
      period: "2020 – 2021",
      score: "89.33%",
    },
    {
      degree: "SSLC",
      institution: "St. Francis English Medium High School",
      period: "2018 – 2019",
      score: "90.24%",
    },
  ],
  skillCategories: [
    {
      title: "Programming Languages",
      icon: "code",
      skills: [
        { name: "Python", level: 92 },
        { name: "JavaScript", level: 82 },
        { name: "Java", level: 78 },
        { name: "C", level: 72 },
      ],
    },
    {
      title: "AI / ML & Data",
      icon: "brain",
      skills: [
        { name: "Machine Learning", level: 90 },
        { name: "Deep Learning (CNN/VGG/ResNet)", level: 85 },
        { name: "RAG Applications", level: 82 },
        { name: "Data Analysis & Preprocessing", level: 88 },
      ],
    },
    {
      title: "Web & Frameworks",
      icon: "database",
      skills: [
        { name: "HTML / CSS", level: 90 },
        { name: "React.js", level: 80 },
        { name: "Node.js", level: 72 },
        { name: "SQL / Postgres", level: 80 },
      ],
    },
    {
      title: "Tools & Platforms",
      icon: "tools",
      skills: [
        { name: "Visual Studio Code", level: 92 },
        { name: "MySQL / XAMPP", level: 82 },
        { name: "TensorFlow / Keras", level: 85 },
        { name: "Git & Collaboration", level: 78 },
      ],
    },
  ] as SkillCategory[],
  contact: {
    email: "thrushasshetty@gmail.com",
    phone: "+91-9632612300",
    location: "Visakhapatnam (Vizag), Andhra Pradesh",
    linkedin: "https://www.linkedin.com/in/thrusha",
    github: "",
  },
  socialsNote: "Open to opportunities, collaborations, and interesting conversations.",
};

export const personalInfo = {
  name: "Nirikshan Shesam",
  title: "Full Stack Developer",
  subtitle: "AI & ML Engineer",
  email: "nirikshanshesam@gmail.com",
  location: "Hyderabad, Telangana",
  github: "https://github.com/nirikshan2004",
  linkedin: "https://www.linkedin.com/in/nirikshan-shesam-5628ab244/",
  portfolio: "https://nirikshan-portfolio.vercel.app/",
  summary: "B.Tech CSE (AI & ML) graduate building production-grade web apps and AI-powered systems. Currently at Metaglobe Technologies developing a full-featured admin panel.",
}

export const projects = [
  {
    title: "FitAI",
    description: "AI-powered fitness & nutrition app with Gemini API meal planner, Supabase auth, and interactive dashboard.",
    tech: ["React", "TypeScript", "Supabase", "Gemini API", "Tailwind"],
    live: "https://nanis-fitai-react.vercel.app/login",
    github: "https://github.com/nirikshan2004",
    featured: true,
  },
  {
    title: "Fire Detection System",
    description: "Real-time CNN fire detection achieving 92% accuracy across 4 architectures with live webcam feed and alerts.",
    tech: ["Python", "TensorFlow", "Flask", "React", "MongoDB"],
    live: "#",
    github: "https://github.com/nirikshan2004",
    featured: true,
  },
  {
    title: "Jax AI Assistant",
    description: "Multi-modal AI agent with voice, text, and image support using OpenAI GPT and Web Speech API.",
    tech: ["Python", "Flask", "OpenAI GPT", "NLP", "JavaScript"],
    live: "https://nani-voice-assistant.onrender.com/",
    github: "https://github.com/nirikshan2004",
    featured: false,
  },
]

export const skills = {
  Languages: ["Python", "JavaScript (ES6+)", "TypeScript", "C++", "Java", "SQL"],
  Frontend: ["React.js", "React Native", "Tailwind CSS", "Vite", "SCSS", "Framer Motion", "React Bootstrap", "HTML5", "CSS3", "Recharts", "React Router"],
  "Backend & Database": ["Node.js", "Express.js", "Flask", "REST APIs", "JWT Auth", "Axios", "Middleware", "RBAC", "MongoDB Atlas", "MySQL", "Supabase"],
  "AI / ML": ["TensorFlow", "OpenAI GPT", "Gemini API", "NLP", "Prompt Engineering", "CNN", "YOLO", "Transfer Learning", "Computer Vision", "OpenRouter"],
  Tools: ["Git", "GitHub", "Postman", "VS Code", "Vercel", "Docker", "Netlify", "Claude"],
  "Concepts & Creative": ["OOP", "SDLC", "MVC", "Agile", "Component-Based Architecture", "Code Reviews", "Video Editing", "Content Creation", "Photography"],
}

export const experience = [
  {
    role: "Trainee Software Engineer – AI Department",
    company: "Metaglobe Technologies Pvt. Ltd.",
    location: "Hitech City, Hyderabad",
    period: "Apr 2026 – Present",
    points: [
      "Architected a production-grade devotional-services admin panel (React, TypeScript, Vite, React Bootstrap) — 10+ CRUD modules with full multilingual support (English, Hindi, Telugu)",
      "Independently built a standalone multi-step Pandit onboarding platform (pandit.ekatva.online) from scratch, with multipart form-data submissions and image uploads",
      "Led migration of all API integrations to a secured production domain (api.ekatva.online), diagnosing and resolving CORS/redirect issues with backend engineering",
      "Built complete JWT auth (custom hooks, Axios client, role-based protected routing) and a reusable global SCSS component library across 10+ modules",
    ],
  },
  {
    role: "Intern Trainer – Problem Solving and OOP",
    company: "Technical Hub",
    location: "Hyderabad",
    period: "2025",
    points: [
      "Designed & delivered 6-month training program for 30+ students",
      "Covered Python, Java, HTML, CSS, Node.js, and React.js with live coding demos",
      "Mentored students in OOP concepts through structured code reviews",
    ],
  },
]
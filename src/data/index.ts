export const personalInfo = {
  name: "Nirikshan Shesam",
  title: "Full-Stack Developer",
  subtitle: "AI & ML Engineer",
  email: "nirikshanshesam@gmail.com",
  location: "Hyderabad, Telangana",
  github: "https://github.com/nirikshan2004",
  linkedin: "https://www.linkedin.com/in/nirikshan-shesam/",
  portfolio: "https://nirikshan-dev-portfolio.vercel.app/",
  summary: "B.Tech CSE (AI & ML) graduate building production-grade web apps and AI-powered systems. Currently at Metaglobe Technologies developing a full-featured admin panel.",
}

export const projects = [
  {
    title: "FitAI",
    description: "AI-powered fitness and nutrition app with a Gemini API meal planner, Supabase authentication, and an interactive dashboard.",
    tech: ["React", "TypeScript", "Supabase", "Gemini API", "Tailwind"],
    live: "https://nanis-fitai-react.vercel.app/login",
    github: "https://github.com/nirikshan2004",
    featured: true,
  },
  {
    title: "Fire Detection System",
    description: "Real-time fire detection from a live webcam feed, with alerts. Compared four CNN architectures; the best reached 92% accuracy.",
    tech: ["Python", "TensorFlow", "Flask", "React", "MongoDB"],
    live: "#",
    github: "https://github.com/nirikshan2004",
    featured: true,
  },
  {
    title: "Nani",
    description: "Voice assistant powered by Gemini. Talk or type to search the web, check the weather, see photos, ask about your images, and set reminders.",
    tech: ["Gemini API", "Voice", "Web search", "Image understanding"],
    live: "https://nani-voice-assistant.vercel.app/",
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
      "Architected a production-grade devotional-services admin panel (React, TypeScript, Vite, React Bootstrap) — 20+ CRUD modules with full multilingual support (English, Hindi, Telugu)",
      "Independently built a standalone multi-step Pandit onboarding platform (pandit.ekatva.online) from scratch, with multipart form-data submissions and image uploads",
      "Led migration of all API integrations to a secured production domain (api.ekatva.online), diagnosing and resolving CORS/redirect issues with backend engineering",
      "Built complete JWT auth (custom hooks, Axios client, role-based protected routing) and a reusable global SCSS component library across 20+ CRUD modules",
    ],
  },
  {
    role: "Intern Trainer – Problem Solving and OOP",
    company: "Technical Hub",
    location: "Hyderabad",
    period: "2025",
    points: [
      "Designed and delivered a 6-month training program for 30+ students",
      "Taught Python, Java, HTML, CSS, Node.js, and React.js through live coding demos",
      "Mentored students on OOP concepts through structured code reviews",
    ],
  },
]
// Edit this file, save, then push to the production branch.
const profile = {
  leetcode: "Rupam_sana123",
  certificateFile: "",
  testimonials: [],
  web3FormsKey: "", // Public Web3Forms access key
  name: "Rupam Sana",
  initials: "RS",
  role: "Full Stack Web Developer",
  location: "Howrah, West Bengal",
  email: "rupamsana73@gmail.com",
  github: "https://github.com/rupamsana73",
  linkedin: "https://linkedin.com/in/rupam-sana-92a59935a",
  resume: "./Rupam-Sana-Resume.pdf",
  status: "Open to work",
  stack: ["Python", "Django", "JavaScript"],
  intro: "I build web applications with Python, Django and JavaScript, from database models to interactive interfaces.",
  about: [
    "I’m a BCA graduate with a 7.9 CGPA, currently pursuing my MCA at MAKAUT.",
    "I’m looking for an entry-level role in software, web or backend development."
  ],
  skills: {
    Languages: ["Python", "Java", "C"],
    Frontend: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Leaflet.js"],
    Backend: ["Django", "Django REST Framework"],
    Databases: ["SQLite", "MySQL", "PostgreSQL"],
    Fundamentals: ["OOP", "DBMS", "OS", "SDLC", "DSA"],
    "Tools & APIs": ["Git", "GitHub", "REST API", "Authentication"]
  },
  projects: [
    {
      title: "MediGuardian", category: "Healthcare", icon: "pulse",
      summary: "Medicine reminders and dose tracking for families caring for older adults.",
      tags: ["Django", "JavaScript", "PWA"],
      features: ["Schedule medicine reminders and record when each dose was taken.", "Review dose history with linked caregivers.", "Keep prescriptions and health records together."],
      url: "https://eldercare-medigurdian.vercel.app/"
    },
    {
      title: "TutorSetu", category: "Education", icon: "book",
      summary: "A marketplace connecting students with tutors.",
      tags: ["Django 5", "DRF", "Testing"],
      features: ["Serve marketplace data through Django REST Framework.", "Control access by user role and protect uploaded documents.", "Check application behaviour with automated tests."],
      url: "https://tutorsetu-v2.vercel.app/"
    },
    {
      title: "Expense Tracker", category: "Finance", icon: "chart",
      summary: "A personal spending log with monthly analytics.",
      tags: ["Django", "CRUD", "Analytics"],
      features: ["Add, review, edit and delete expenses.", "Compare spending by month and export expense history."]
    }
  ],
  education: [
    ["MCA", "MAKAUT", "Pursuing", ""],
    ["BCA", "SMC (MAKAUT)", "2023–2026", "CGPA 7.9"],
    ["XII · Commerce", "WBCHSE", "2023", "79.2%"],
    ["X", "WBBSE", "2021", "77.85%"]
  ],
  experience: {
    role: "Python & Django Intern", date: "Jul–Aug 2025",
    description: "Built backend logic and database models, worked on authentication and used Git for version control."
  },
  certificate: {title: "Career Edge – Young Professional", issuer: "TCS iON", date: "June 2025"},
  softSkills: ["Problem-solving", "Willingness to learn", "Communication", "Time management", "Adaptability", "Teamwork"],
  contact: "Have an opening or a project in mind? Send me a message.",
  ui: {
    nav: {home:"Home", about:"About", skills:"Skills", projects:"Projects", experience:"Experience"},
    talk:"Let’s talk", work:"View projects", download:"Download resume",
    headings:{about:"About me",skills:"Technical skills",projects:"Selected projects",education:"Education",experience:"Experience",certificate:"Certification",soft:"Soft skills",contact:"Get in touch"},
    all:"All", details:"Case study", live:"Visit live site", top:"Back to top",
    form:["Name","Email","Message"],send:"Send message",draft:"Open email app",
    fallback:"Opens a draft in your email app. Send it there to finish.",
    sending:"Sending…", success:"Thanks! Your message was sent.",
    error:"Couldn’t send your message. Please try again or email me directly.",
    filename:"profile.py", run:"Run", reset:"Reset", skip:"Skip to content"
  }
};

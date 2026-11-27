export interface ProjectLink {
  label: string;
  href: string;
  kind: "code" | "external";
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: string;
  challenge: string;
  technologies: readonly string[];
  visual: string;
  alt: string;
  status?: string;
  links?: readonly ProjectLink[];
  featured?: boolean;
}

export const profile = {
  name: "Ali Ismet Kavrak",
  location: "London, UK",
  role: "Computer Science student & software developer",
  university: "Queen Mary University of London",
  degree: "BSc Computer Science",
  studyPeriod: "2024–2027",
  graduation: "June 2027",
  email: "aliikavrak@yahoo.com",
  github: "https://github.com/alikavrak",
  linkedin: "https://www.linkedin.com/in/ali-kavrak-377141397",
  summary: "Final-year Computer Science student at Queen Mary University of London. I build local AI tools, web applications and software for practical problems.",
  description: "Ali Ismet Kavrak is a software developer and Computer Science student in London. Explore projects in local AI, web development, Java and time-series forecasting.",
  availability: "Open to flexible and part-time roles in London during my studies, and junior or graduate opportunities after June 2027.",
  cv: undefined as string | undefined,
};

export const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export const projects: readonly Project[] = [
  {
    slug: "local-rag",
    title: "Local RAG Assistant",
    category: "AI & retrieval",
    summary: "A command-line assistant that answers questions about plain-text documents with Qwen3 running locally through Microsoft Foundry Local.",
    challenge: "Ranks document passages by cosine similarity over embeddings stored in SQLite, then passes the closest match to the model.",
    technologies: ["Python", "Foundry Local", "Qwen3", "SQLite"],
    visual: "retrieval.svg",
    alt: "Concept diagram showing documents flowing through retrieval to a local model.",
    links: [{ label: "View code", href: "https://github.com/alikavrak/foundry-local-rag-assistant", kind: "code" }],
    featured: true,
  },
  {
    slug: "namsal",
    title: "Namsal Gıda Website",
    category: "Web development",
    summary: "A responsive corporate website for a frozen food manufacturer, with Turkish and English pages, product information, a catalogue, galleries and contact.",
    challenge: "Built a consistent layout and navigation across both languages, from product discovery to enquiries.",
    technologies: ["HTML", "CSS", "JavaScript"],
    visual: "namsal.svg",
    alt: "",
    status: "Live website",
    links: [{ label: "Visit website", href: "https://namsal.com.tr/", kind: "external" }],
    featured: true,
  },
  {
    slug: "commerce",
    title: "Namsal Shop Prototype",
    category: "E-commerce",
    summary: "A retail prototype with searchable products, filters, sorting, product details and a cart.",
    challenge: "Connected cart and inventory logic to a sandbox checkout to test the payment flow.",
    technologies: ["JavaScript", "Node.js", "Payment API"],
    visual: "commerce.svg",
    alt: "",
    status: "Prototype",
  },
  {
    slug: "horse-race",
    title: "Horse Race Simulator",
    category: "Desktop software",
    summary: "A Java coursework project with a console simulation and a Swing interface for configuring and viewing races.",
    challenge: "Modelled horse state and randomised race progression. The Swing version supports custom line-ups, track surfaces and weather.",
    technologies: ["Java", "Swing", "OOP"],
    visual: "race.svg",
    alt: "",
    links: [{ label: "View code", href: "https://github.com/alikavrak/HorseRaceSimulator", kind: "code" }],
  },
  {
    slug: "stock-forecasting",
    title: "Stock Price Forecasting",
    category: "Final-year project",
    summary: "A study of statistical and machine learning approaches to forecasting stock prices from historical time-series data.",
    challenge: "The planned comparison uses Yahoo Finance data and considers how forecasts behave across different market periods.",
    technologies: ["Python", "ARIMA / SARIMA", "LSTM"],
    visual: "forecast.svg",
    alt: "",
    status: "In progress",
  },
];

export const experience = [
  {
    organisation: "Synk",
    role: "Virtual Engineering Intern",
    date: "Aug–Sep 2026",
    description: "Tested real-time collaboration across computers and configurations, looking at responsiveness, stability and unexpected behaviour.",
  },
  {
    organisation: "Microsoft AI Innovators Internship",
    role: "Programme participant",
    date: "Aug 2026",
    description: "Built a local document question-answering assistant during a virtual programme using Python, Foundry Local and Qwen3.",
  },
];

export const skills = [
  { title: "Languages", icon: "code", items: ["Python", "Java", "JavaScript", "SQL"] },
  { title: "Web development", icon: "window", items: ["HTML & CSS", "Responsive design", "Django", "REST APIs", "Payment integration"] },
  { title: "AI & data", icon: "nodes", items: ["RAG", "Embeddings", "Semantic retrieval", "Local LLM inference", "SQLite"] },
  { title: "Tools & engineering", icon: "tools", items: ["Git & GitHub", "Debugging", "Software testing", "Object-oriented design", "Unity"] },
] as const;

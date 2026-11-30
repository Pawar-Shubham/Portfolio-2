export interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  description: string;
  highlights: string[];
  current?: boolean;
}

export const profile = {
  name: "Shubham Pawar",
  role: "AI Engineer",
  tagline: "LLM Applications | Computer Vision | Machine Learning | Document AI",
  bio: "AI Engineer with experience building and deploying production-oriented LLM applications, document-intelligence pipelines, RAG systems, computer-vision workflows, and AI-enabled business tools. Hands-on with Python, FastAPI, multimodal LLM APIs, OCR, vector retrieval, and containerised deployment. Published researcher in AI-based adaptive traffic control.",
  location: "Ahmedabad, India",
  email: "pawar.shubham.live@gmail.com",
  portfolio: "pawar-shubham.github.io/Portfolio",
  linkedin: "linkedin.com/in/pawar-shubham-live",
  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&sat=-100",
  alt: "Portrait of Shubham Pawar in grayscale",
};

export const experience: Experience[] = [
  {
    company: "Persist Ventures",
    role: "Full Stack AI Engineer",
    location: "California, USA",
    period: "Apr 2025 – Present",
    current: true,
    description:
      "Building AI-powered web products end-to-end. Document intelligence pipelines with 93–97% accuracy, legislative data integration across 6 government APIs, RAG workflows, and computer vision systems — all containerised on AWS.",
    highlights: [
      "Build AI-powered web products with Python, FastAPI, React/Next.js, PostgreSQL, Docker, AWS, and LLMs",
      "93–97% field-level extraction accuracy across 7–10 document types",
      "Integrated 6 government data sources into legislative-intelligence pipelines",
      "Built RAG workflows with FAISS vector retrieval and semantic search",
    ],
  },
  {
    company: "CloudSpikes MultiCloud Solutions",
    role: "Python Developer Intern",
    location: "Ontario, Canada",
    period: "Nov 2024 – Dec 2024",
    description:
      "PCB defect detection using ResNet and embedding-based analysis. Built AI-powered voice-calling workflows with LLM-driven dialogue, and supported Docker/Kubernetes deployment pipelines.",
    highlights: [
      "PCB defect detection using ResNet and embedding-based analysis",
      "AI-powered voice-calling workflow with LLM-driven dialogue",
      "Docker, Kubernetes, CI/CD pipeline deployment",
    ],
  },
  {
    company: "Infolabz",
    role: "Python Intern",
    location: "Gujarat, India",
    period: "May 2021 – Jun 2021",
    description:
      "Developed backend REST APIs and wrote 26–30 automated unit test cases using Python's unittest framework to validate API behaviour and application logic.",
    highlights: [
      "Backend REST API development",
      "Automated unit testing with Python unittest",
    ],
  },
];

export const education = [
  {
    degree: "B.E. in Computer Engineering",
    institution: "LDRP Institute of Technology and Research",
    location: "Gandhinagar, India",
    period: "2022 – 2025",
    grade: "CGPA: 7.8",
  },
  {
    degree: "Diploma in Computer Engineering",
    institution: "Government Polytechnic – Ahmedabad",
    location: "Ahmedabad, India",
    period: "2019 – 2022",
    grade: "CGPA: 9.2",
  },
];

export const achievements = [
  "Research published in Springer journal on AI-driven dynamic traffic control",
  "Secured ₹90,000 in project funding from KSV SSIP Cell",
  "1st Place at Project Expo 2022, Government Polytechnic Ahmedabad",
];

export const techStack = {
  "Programming": "Python, JavaScript, TypeScript, SQL",
  "LLMs & Retrieval": "OpenAI, Anthropic, Gemini, RAG, LangChain, LangGraph, MCP",
  "Computer Vision": "OpenCV, YOLO, MediaPipe, PaddleOCR, OpenAI Vision",
  "Machine Learning": "PyTorch, TensorFlow, scikit-learn, FAISS, Pinecone",
  "Backend & Data": "FastAPI, Flask, PostgreSQL, SQLAlchemy, Redis, WebSockets",
  "Frontend": "React, Next.js, React Native, HTML, CSS",
  "Cloud & DevOps": "AWS, Docker, Kubernetes, GitHub Actions, Nginx",
};

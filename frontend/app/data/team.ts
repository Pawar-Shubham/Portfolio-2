/* Profile, experience, education and skills. Follows resume v15. */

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
  role: "AI/ML Engineer",
  tagline: "Generative AI | Applied AI | Backend Engineering",
  bio: "AI/ML engineer with 2 years of experience designing and deploying LLM applications, RAG and MCP systems, computer vision and document AI. I've cut inference latency by 90% and reached 94–97% extraction accuracy on production Python, FastAPI, PostgreSQL, Docker, Kubernetes and AWS stacks. Primary author of Springer-published research on AI traffic control.",
  location: "Ahmedabad, India",
  email: "pawar.shubham.live@gmail.com",
  portfolio: "pawar-shubham.github.io/Portfolio",
  linkedin: "linkedin.com/in/pawar-shubham-live",
  image: "/profile.jpg",
  alt: "Portrait of Shubham Pawar",
};

export const experience: Experience[] = [
  {
    company: "Persist Ventures",
    role: "Full Stack AI Engineer",
    location: "California, USA",
    period: "Apr 2025 – Present",
    current: true,
    description:
      "Computer vision, document AI, RAG code generation and multi-tenant SaaS backends across Margentra, Pump Gym, VibesCoded and Chain Reach: 90% lower pose estimation latency, 94–97% field-level extraction accuracy, and shared auth, CI/CD and monitoring.",
    highlights: [
      "Reduced real-time pose estimation latency by 90% (1,000 ms to 100 ms per frame)",
      "94–97% field-level accuracy across 7–10 document types with LLM extraction and arithmetic checks",
      "Repository-aware RAG code generation with two-stage retrieval over FAISS",
      "Multi-tenant AI SaaS with inventory extraction, recipe generation, pricing analysis and product matching",
      "JWT, OAuth2/PKCE and RBAC; CI/CD with Docker, Kubernetes and rollbacks; monitoring and alerting",
    ],
  },
  {
    company: "Vital Ventures",
    role: "Full Stack AI Engineer",
    location: "California, USA",
    period: "Feb 2026 – Present",
    current: true,
    description:
      "Part of Persist Ventures. Government intelligence, procurement automation and AI product backends across VoteImpact, ImpactLine, ImpactLine Bid, Dream Weaving and Polylever, including an agentic corruption risk pipeline in LangGraph and a 10-tool MCP server.",
    highlights: [
      "Pipelines ingesting 1,000–10,000 federal and state bills from 6 government sources",
      "Agentic corruption risk pipeline in LangGraph and LangChain with deterministic scoring",
      "Vision-based PDF form automation at 97% content retrieval and 95–97% field placement accuracy",
      "10-tool MCP server integrating Claude and OpenAI Codex",
      "Toxicity and grooming detection on 3 self-hosted Hugging Face models",
    ],
  },
  {
    company: "CloudSpikes MultiCloud Solutions",
    role: "Python Developer Intern",
    location: "Ontario, Canada",
    period: "Nov 2024 – Dec 2024",
    description:
      "Built a deep learning PCB defect detector with transfer learning, pretrained ResNet features and embedding similarity, and an AI voice calling agent combining speech-to-text, LLM dialogue with memory and text-to-speech, tested on live calls and deployed with Docker and Kubernetes.",
    highlights: [
      "PCB defect detector using transfer learning, pretrained ResNet features and embedding similarity",
      "AI voice calling agent with speech-to-text, LLM dialogue with memory and text-to-speech on Flask",
      "Validated on live phone calls and deployed with Docker, Kubernetes and CI/CD",
    ],
  },
  {
    company: "Infolabz",
    role: "Python Intern",
    location: "Gujarat, India",
    period: "May 2021 – Jun 2021",
    description:
      "Developed Python REST APIs and wrote unittest test cases validating API behaviour and application logic.",
    highlights: ["Python REST APIs", "Automated unit tests with unittest"],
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
    institution: "Government Polytechnic, Ahmedabad",
    location: "Ahmedabad, India",
    period: "2019 – 2022",
    grade: "CGPA: 9.2",
  },
];

export const achievements = [
  "Primary author of a Springer-published paper on AI traffic control and emergency vehicle priority",
  "Secured ₹1,00,000 from the KSV SSIP Cell for the Dynamic Traffic Control System",
  "1st Place at Project Expo 2022, Government Polytechnic, Ahmedabad",
];

export const techStack = {
  "AI/ML & GenAI":
    "OpenAI, Anthropic Claude, Google Gemini, Hugging Face Transformers, BERT, PyTorch, TensorFlow, Keras, scikit-learn, NumPy, Pandas, Quantization",
  "RAG & LLM Engineering":
    "RAG, AI Agents, LangChain, LangGraph, MCP, FAISS, Pinecone, Embeddings, Semantic Search, Structured Outputs, Pydantic, Prompt Security",
  "Computer Vision & Document AI": "OpenCV, MediaPipe, YOLO, PaddleOCR, OpenAI Vision, Pose Estimation, Object Detection",
  "Backend & Data":
    "Python, SQL, FastAPI, Flask, REST APIs, WebSockets, SSE, WebRTC, PostgreSQL, SQLAlchemy, Alembic, Redis",
  "Frontend": "JavaScript, TypeScript, React, Next.js, React Native, TanStack Query, Tailwind CSS",
  "Cloud & DevOps": "AWS (EC2, S3), Docker, Kubernetes, Argo CD, GitHub Actions, CI/CD, Nginx, Cloudflare",
  "Security & IoT": "JWT, OAuth 2.0, PKCE, RBAC, Raspberry Pi, ESP32, ESP8266, MicroPython",
};

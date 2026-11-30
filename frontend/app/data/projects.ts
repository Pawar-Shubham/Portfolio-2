export interface Project {
  slug: string;
  name: string;
  headline: string;
  description: string;
  categories: string[];
  image: string;
  alt: string;
  color: string;
  year: number;
  industry: string;
  challenge: string;
  idea: string;
  deliverables: string[];
}

export const projects: Project[] = [
  {
    slug: "document-intelligence",
    name: "Document Intelligence",
    headline: "93–97% field-level accuracy across 10 document types.",
    description:
      "Built production OCR and document-intelligence workflows supporting 7–10 document types using OpenAI Vision, PaddleOCR, and OpenCV with automated validation — plus an AI-powered PDF form-filling solution with 97% field retrieval accuracy.",
    categories: ["Document AI", "Computer Vision", "LLM Applications"],
    image: "https://images.unsplash.com/photo-1568667256549-094345857637?w=800&h=600&fit=crop",
    alt: "Stacks of documents with structured data overlays",
    color: "#e8a87c",
    year: 2025,
    industry: "Document Processing",
    challenge:
      "Enterprise workflows depend on hundreds of document formats — invoices, contracts, government forms — each with its own layout. Manual extraction is slow and error-prone. The system needed to handle 30–40 page documents reliably while maintaining near-human accuracy.",
    idea:
      "Combined OpenAI Vision for semantic understanding with PaddleOCR for precise text extraction and OpenCV for layout analysis. Built coordinate-based validation for form filling, achieving 95–97% field-placement accuracy. Automated validation checks catch edge cases before they reach production.",
    deliverables: [
      "OCR pipeline (7–10 doc types)",
      "AI PDF form-filling system",
      "MCP server with 8 tools",
      "Automated validation layer",
      "Document-layout understanding engine",
    ],
  },
  {
    slug: "legislative-intelligence",
    name: "Legislative Intelligence",
    headline: "Six government data sources. One unified pipeline.",
    description:
      "Integrated Congress.gov, GovInfo, OpenStates, LegiScan, Regulations.gov, and SAM.gov into legislative-intelligence pipelines processing 1,000–10,000 records with semantic search and LLM-generated summaries.",
    categories: ["LLM Applications", "Full Stack AI"],
    image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800&h=600&fit=crop",
    alt: "Capitol building dome with data visualization overlay",
    color: "#a8d5ba",
    year: 2025,
    industry: "GovTech",
    challenge:
      "Legislative data is scattered across six disconnected government APIs, each with different schemas, rate limits, and update cadences. Analysts needed a single pane of glass with keyword and semantic search across all sources, plus weekly refreshes without data loss.",
    idea:
      "Built a unified ingestion layer with retry-with-backoff error handling, structured extraction via LLMs, and FAISS-based semantic search. Weekly scheduled refreshes keep data current. The pipeline processes thousands of records into searchable, summarised intelligence.",
    deliverables: [
      "6 government API integrations",
      "Semantic search with embeddings",
      "LLM-generated summaries",
      "Scheduled refresh pipeline",
      "Structured extraction layer",
    ],
  },
  {
    slug: "dynamic-traffic-control",
    name: "DTCS",
    headline: "AI-driven traffic control. Published in Springer.",
    description:
      "Designed a vehicle-recognition and adaptive traffic-control system using live camera input and IoT hardware, with emergency-vehicle prioritisation. Research published in Springer; project secured ₹90,000 in funding.",
    categories: ["Computer Vision", "Machine Learning"],
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop",
    alt: "City traffic and roads at night with motion trails",
    color: "#e8e4da",
    year: 2024,
    industry: "Smart City & IoT",
    challenge:
      "Fixed-timer traffic signals waste time and fuel. Emergency vehicles get stuck in congestion. The system needed to adapt signal timings in real time based on actual traffic density, while giving absolute priority to ambulances and fire trucks.",
    idea:
      "Built a TensorFlow-based vehicle recognition pipeline feeding into Raspberry Pi and ESP32 controllers. The system counts vehicles per lane, adjusts signal timing proportionally, and detects emergency vehicles for instant priority override. Deployed as a working prototype with live camera input.",
    deliverables: [
      "Vehicle recognition model (TensorFlow)",
      "Adaptive signal timing algorithm",
      "Emergency vehicle prioritisation",
      "IoT controller firmware (ESP32)",
      "Springer research publication",
    ],
  },
  {
    slug: "content-moderation",
    name: "Content Moderation AI",
    headline: "Self-hosted models. Zero external API dependency.",
    description:
      "Developed an AI-powered content moderation system using self-hosted models in containerised environments to automatically flag policy-violating content — eliminating dependence on costly external AI APIs.",
    categories: ["LLM Applications", "Machine Learning"],
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=600&fit=crop",
    alt: "Abstract digital shield with neural network patterns",
    color: "#f0c4d4",
    year: 2025,
    industry: "Platform Safety",
    challenge:
      "Content moderation at scale using external APIs is expensive and introduces latency and privacy concerns. The platform needed automated screening that could run on its own infrastructure, with consistent policy enforcement and fast response times.",
    idea:
      "Deployed self-hosted AI models in Docker containers, integrated directly into application workflows. The system handles automated content screening in-process — no data leaves the infrastructure. INT8 quantisation on GPU instances achieved 10–15% faster inference with minimal accuracy trade-off.",
    deliverables: [
      "Self-hosted moderation models",
      "Containerised deployment (Docker)",
      "INT8 quantisation pipeline",
      "Application workflow integration",
      "Policy-violation classification",
    ],
  },
  {
    slug: "skychords",
    name: "SkyChords",
    headline: "AI-assisted melody composition. 90% accuracy.",
    description:
      "An AI music generator with MIDI generation and audio streaming — combining deep learning with musical theory for automated melody composition that actually sounds good.",
    categories: ["Machine Learning", "Full Stack AI"],
    image: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=800&h=600&fit=crop",
    alt: "Piano keys with colorful sound wave visualization",
    color: "#d4d0f0",
    year: 2024,
    industry: "Music & Creative AI",
    challenge:
      "Generating melodies that feel musical — not just statistically plausible — is one of the hardest creative AI problems. The system needed to produce compositions that follow harmonic rules while maintaining originality and emotional resonance.",
    idea:
      "Built a PyTorch model trained on structured musical patterns, outputting MIDI sequences that follow chord progressions and rhythmic structures. Flask backend handles generation requests; React Native frontend provides real-time audio streaming and playback controls.",
    deliverables: [
      "PyTorch melody generation model",
      "MIDI generation pipeline",
      "Audio streaming backend (Flask)",
      "React Native mobile app",
      "Musical theory integration",
    ],
  },
  {
    slug: "computer-vision-suite",
    name: "Vision Suite",
    headline: "Detection. Tracking. Pose. 77% mAP.",
    description:
      "A comprehensive computer-vision toolkit for object detection, tracking, pose estimation, and exercise recognition — using YOLO, MediaPipe, and OpenCV with real-time video processing capabilities.",
    categories: ["Computer Vision", "Machine Learning"],
    image: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=800&h=600&fit=crop",
    alt: "Person exercising with pose estimation skeleton overlay",
    color: "#e8e0d0",
    year: 2025,
    industry: "Computer Vision",
    challenge:
      "Real-time computer vision demands fast inference without sacrificing accuracy. The system needed to handle multiple tasks — object detection, centroid tracking, pose estimation, and exercise feedback — while running smoothly on GPU instances with optimised model weights.",
    idea:
      "Built a modular pipeline combining YOLOv8 for detection, centroid tracking for counting, and MediaPipe for pose estimation. INT8 quantisation on AWS GPU instances delivered 10–15% faster inference with only 0–2 percentage-point mAP reduction. Exercise recognition provides real-time form feedback.",
    deliverables: [
      "Object detection (YOLOv8, 77% mAP)",
      "Vehicle counting & speed estimation",
      "Pose estimation pipeline",
      "Exercise recognition & feedback",
      "INT8 quantisation optimisation",
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const idx = projects.findIndex((p) => p.slug === slug);
  return projects[(idx + 1) % projects.length];
}

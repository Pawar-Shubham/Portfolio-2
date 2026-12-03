/**
 * Case studies. Names, roles, stacks and numbers follow the Portfolio Project
 * Breakdown (Dec 2026) and resume v15, so the site and the resume agree.
 */
export interface Project {
  slug: string;
  name: string;
  /** One line for cards and the case-study header. */
  headline: string;
  /** Two or three sentences: what it is and what I did. */
  description: string;
  categories: string[];
  image: string;
  alt: string;
  /** Leave out when the year isn't known; the UI then hides it. */
  year?: number;
  /** Where it was built: an employer, or "Personal project". */
  company: string;
  role: string;
  industry: string;
  challenge: string;
  idea: string;
  /** What I built, one finished sentence each. */
  deliverables: string[];
  /** Confirmed in the code but kept off the resume for space. */
  alsoBuilt?: string[];
  stack: string[];
  /** The live product, when it is public. */
  url?: string;
}

export const projects: Project[] = [
  {
    slug: "margentra",
    name: "Margentra",
    headline: "Restaurant paperwork in, recipe costs and live P&L out.",
    description:
      "An AI restaurant intelligence SaaS that turns receipts, invoices, menus and payroll documents into inventory, recipe costing and profit data. As primary contributor I built the document pipeline, the AI workflows and much of the multi-tenant backend.",
    categories: ["Document AI", "Computer Vision", "LLM Applications"],
    image: "/projects/margentra.webp",
    alt: "Margentra share card: \"Know Your P&L Before Service Ends\" beside the restaurant dashboard",
    year: 2025,
    company: "Persist Ventures",
    url: "https://margentra.com/",
    role: "Primary contributor",
    industry: "Restaurant SaaS",
    challenge:
      "Restaurants run on paper. Supplier invoices, receipts, menus and payroll sheets arrive scanned, photographed at an angle or as 40-page PDFs, and the same ingredient is named differently on every supplier's invoice. Turning that into inventory and recipe costs an owner can trust meant reading messy documents accurately, reconciling item names, and doing unit maths precisely enough to price a dish.",
    idea:
      "A multi-stage OCR pipeline corrects perspective with OpenCV, detects and tiles tables, then reads them with PaddleOCR and OpenAI Vision. An LLM extracts the fields and arithmetic checks confirm the totals add up, reaching 94–97% field-level accuracy across 7–10 document types. Batches run on up to 20 parallel workers with deduplication, so a 30–40 page document finishes in about 3–4 minutes. A two-tower embedding model with FAISS links the same item listed under different names, and a Decimal-precision engine converts between 20+ units for recipe costing.",
    deliverables: [
      "Multi-stage OCR pipeline: OpenCV perspective correction, table detection and tiling, feeding PaddleOCR and OpenAI Vision.",
      "LLM field extraction with arithmetic checks, reaching 94–97% field-level accuracy across 7–10 document types.",
      "Concurrent batch processing with up to 20 parallel workers and deduplication: 30–40 page documents in about 3–4 minutes.",
      "4 AI workflows: inventory extraction, recipe generation, pricing analysis and product matching.",
      "Two-tower embedding model with FAISS that links the same item listed under different names.",
      "Decimal-precision unit normalization across 20+ measurement units for recipe costing.",
      "Multi-tenant platform covering inventory, live P&L analytics, payroll extraction and organization-level tenancy.",
      "Removed N+1 query bottlenecks in the backend.",
    ],
    stack: [
      "Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "PaddleOCR", "OpenAI Vision", "OpenCV",
      "FAISS", "React", "TypeScript", "AWS S3", "Docker", "GitHub Actions",
    ],
  },
  {
    slug: "voteimpact",
    name: "VoteImpact",
    headline: "Every bill explained, and an agent that follows the money.",
    description:
      "An AI legislative intelligence platform that tracks US federal and state legislation and explains each bill. As a major backend contributor I built the ingestion pipelines, bilingual bill summaries and an agentic corruption risk pipeline in LangGraph.",
    categories: ["LLM Applications", "Full Stack AI"],
    image: "/projects/voteimpact.webp",
    alt: "VoteImpact banner: \"Understand legislation. See how it affects you\" with the Capitol dome",
    year: 2026,
    company: "Vital Ventures",
    url: "https://www.voteimpact.org/",
    role: "Major backend contributor",
    industry: "Civic tech",
    challenge:
      "US legislation is spread across federal and state sources with different schemas and update schedules, and bill text is long and hard to read. Harder questions, such as who lobbied for a bill or whether a sponsor's donors win related contracts, need evidence from lobbying, campaign finance, procurement and court records, gathered quickly and stated without overclaiming.",
    idea:
      "Pipelines ingest 1,000–10,000 bills, bill texts and regulatory records from 6 government sources and refresh weekly. Semantic search and Gemini summaries in English and Spanish score each bill across 6 sectors, citing benefits and risks from the bill itself, and every AI-generated quote is checked against the text. For investigations, a 10-node LangGraph StateGraph has Gemini extract claims while an expansion step decides which sources to query next, fanning out in parallel to lobbying, campaign finance, procurement and court records over bounded, deduplicated rounds. Risk scores come deterministically from Pydantic-validated claims and counter-evidence, and checkpoints let an investigation resume after a failure.",
    deliverables: [
      "Data pipelines ingesting 1,000–10,000 federal and state bills, bill texts and regulatory records from 6 government sources, refreshed weekly.",
      "Semantic bill search and Gemini summaries in English and Spanish, scoring each bill across 6 sectors with benefits and risks cited from the bill.",
      "Agentic corruption risk pipeline in LangGraph and LangChain: a 10-node StateGraph where Gemini extracts claims and an expansion step picks which sources to query next.",
      "Parallel source searches across lobbying, campaign finance, procurement, court and enforcement records (LDA, FEC, SAM.gov, USAspending, CourtListener, DOJ), with bounded, deduplicated follow-up rounds.",
      "Deterministic risk scoring from Pydantic-validated claims and counter-evidence, with AsyncPostgresSaver checkpoints so investigations resume after failures.",
      "Confidence-scored evidence graph and misconduct detection, adding committee report, conferee, legislator and SAM exclusion sources.",
      "Multi-perspective bill analysis that verifies every AI-generated quote against the bill text.",
    ],
    alsoBuilt: [
      "Community discussion system with threaded comments, votes, reactions and mentions",
      "Google sign-in",
    ],
    stack: [
      "Python", "FastAPI", "PostgreSQL", "Alembic", "Google Gemini", "LangGraph", "LangChain",
      "Congress.gov", "GovInfo", "OpenStates", "LegiScan", "Regulations.gov", "SAM.gov", "CourtListener", "Docker",
    ],
  },
  {
    slug: "pump-gym",
    name: "Pump Gym",
    headline: "Live rep counting from a camera, 10× faster per frame.",
    description:
      "Real-time AI fitness and gym management: a live camera tracks posture, reps and sets, while admin tools run several gyms at once. I built the vision pipeline, its optimization and the multi-gym administration.",
    categories: ["Computer Vision", "Machine Learning", "Full Stack AI"],
    image: "/projects/pump-gym.webp",
    alt: "An athlete lifting a kettlebell overhead in a gym, from the Pump Gym homepage",
    year: 2025,
    company: "Persist Ventures",
    url: "https://pumpgym.in/",
    role: "Full Stack AI Engineer",
    industry: "Fitness tech",
    challenge:
      "Coaching from a camera only works if feedback keeps pace with the workout. Pose estimation was taking about a second per frame, far too slow to count reps live, and the gyms using the product also needed to manage members, payments and progress across several locations.",
    idea:
      "MediaPipe model optimization, OpenCV preprocessing and a GPU-enabled EC2 deployment cut latency by 90%, from 1,000 ms to 100 ms per frame. Posture-aware state machines turn pose landmarks into reps, sets and calories with 95.74% repetition counting accuracy, and YOLO detection and tracking recognises exercise equipment at 77% mAP. INT8 quantization on GPU runs 10–15% faster than FP32 for at most a 2-point mAP drop.",
    deliverables: [
      "Cut pose estimation latency by 90%, from 1,000 ms to 100 ms per frame, through MediaPipe model optimization, OpenCV preprocessing and GPU-enabled EC2 deployment.",
      "Posture-aware state machines for rep, set and calorie tracking, reaching 95.74% repetition counting accuracy.",
      "YOLO object detection and tracking for exercise equipment recognition, at 77% mAP.",
      "INT8 quantization on GPU: 10–15% faster inference than FP32, with at most a 2-point mAP drop.",
      "Multi-gym administration with Super Admin, Gym Admin and Member roles (RBAC), plus gym dashboards for members, payments, reps and sets.",
      "AI-generated diet plans and gamified real-time workout feedback.",
    ],
    stack: ["Python", "MediaPipe", "OpenCV", "YOLO", "AWS EC2 (GPU)", "INT8 quantization"],
  },
  {
    slug: "dream-weaving",
    name: "Dream Weaving",
    headline: "Mentorship for young people, with safety built in.",
    description:
      "A mentorship platform that connects young people with mentors, with safety controls built for under-18 users. As primary backend author I built real-time chat and video, self-hosted safety models and Gemini planning tools.",
    categories: ["Machine Learning", "Full Stack AI", "LLM Applications"],
    image: "/projects/dream-weaving.webp",
    alt: "Dream Weaving banner: \"Where Dreams Become Reality\" over a pastel sky",
    year: 2026,
    company: "Vital Ventures",
    url: "https://www.dreamweaving.org/",
    role: "Primary backend author",
    industry: "Youth mentorship",
    challenge:
      "A platform that connects under-18s with adult mentors has to make chat and video calls easy while catching harmful messages, grooming included, before they do damage. Routing every message through an external AI API would add cost and an outside dependency to the most sensitive part of the product.",
    idea:
      "The FastAPI backend provides WebSocket chat with read receipts and WebRTC video calls over STUN/TURN. Toxicity and grooming detection runs on 3 self-hosted Hugging Face models. Gemini planning tools for career roadmaps, an idea lab and a problem solver return Pydantic-validated output, and when validation fails a repair loop feeds the errors back to the model.",
    deliverables: [
      "FastAPI backend as primary author, with WebSocket chat and read receipts, and WebRTC video calls over STUN/TURN.",
      "Toxicity and grooming detection on 3 self-hosted Hugging Face models, reducing reliance on external AI APIs.",
      "Gemini planning tools (career roadmaps, idea lab, problem solver) with Pydantic-validated output and a repair loop that feeds errors back to the model.",
      "PostgreSQL schemas with Alembic migrations, and Google sign-in.",
    ],
    alsoBuilt: [
      "Parental controls: invite flow, read-only view and moderation alerts",
      "Video pitch processing with FFmpeg",
      "Job and scholarship search via TheirStack and SerpApi",
    ],
    stack: [
      "Python", "FastAPI", "PostgreSQL", "Alembic", "WebSockets", "WebRTC",
      "Hugging Face Transformers", "Google Gemini", "Pydantic", "FFmpeg", "Docker",
    ],
  },
  {
    slug: "impactline-bid",
    name: "ImpactLine Bid",
    headline: "Find the contract, fill the forms, never miss a requirement.",
    description:
      "AI government procurement that helps businesses find government contracts, then prepare and submit bids. As primary backend author I built vision-based PDF form filling with OpenAI Vision and PaddleOCR, an AI submission guide and a 10-tool MCP server.",
    categories: ["Document AI", "LLM Applications"],
    image: "/projects/impactline-bid.webp",
    alt: "ImpactLine Bid banner: \"Find government contracts your company can win\" above the opportunities dashboard",
    year: 2026,
    company: "Vital Ventures",
    url: "https://bid.impactline.org/",
    role: "Primary backend author",
    industry: "Government procurement",
    challenge:
      "Government solicitations bury what matters, how to submit, by when and with which forms, in long documents, and the forms themselves are often flat PDFs with no fillable fields. Every requirement has to be read correctly, because one missed form or deadline disqualifies a bid.",
    idea:
      "OpenAI Vision locates the fields on each PDF page, PaddleOCR handles text extraction on some of the steps, and geometric anchoring maps every field to exact PDF coordinates, reaching 97% content retrieval and 95–97% field placement accuracy. An AI submission guide extracts the submission method, deadlines and required forms, verifies every cited quote against the source, and only then drafts the cover letter. A 10-tool MCP server lets Claude and OpenAI Codex pull company data and automate procurement documents.",
    deliverables: [
      "Vision-based PDF form automation: OpenAI Vision locates fields, PaddleOCR extracts text on selected steps, and geometric anchoring maps them to PDF coordinates.",
      "97% content retrieval and 95–97% field placement accuracy in automated form population.",
      "10-tool MCP server integrating Claude and OpenAI Codex with company data retrieval and procurement document automation.",
      "AI submission guide: OpenAI extracts submission method, deadlines and required forms, and every cited quote is verified against the source before cover letters are drafted.",
      "SAM.gov integration with multi-key failover, plus FPDS award outcome checks.",
    ],
    alsoBuilt: [
      "Saved form layouts reused across PDF versions",
      "An AI form-filling proof of concept, as sole author",
    ],
    stack: [
      "Python", "FastAPI", "PostgreSQL", "OpenAI Vision", "PaddleOCR", "OpenAI", "MCP", "SAM.gov", "FPDS", "Next.js", "Docker",
    ],
  },
  {
    slug: "vibescoded",
    name: "VibesCoded",
    headline: "Describe an app in plain English, get it built and published.",
    description:
      "An AI application builder that generates apps from natural-language instructions and publishes them for the user. I built the repository-aware RAG code generation, its prompt safeguards and Cloudflare publishing.",
    categories: ["LLM Applications", "Full Stack AI"],
    image: "/projects/vibescoded.webp",
    alt: "The VibesCoded VC logo on a dark background",
    year: 2025,
    company: "Persist Ventures",
    url: "https://www.vibescoded.com/",
    role: "Full Stack AI Engineer",
    industry: "Developer tools",
    challenge:
      "LLM code generators tend to rewrite what already exists: they regenerate utilities, drift from the codebase's conventions and lose work when a long response gets cut off. Generated apps also had to go live on a real domain, and no user prompt could be allowed to override the system's own instructions.",
    idea:
      "Code is indexed at function and class level in FAISS, so the model reuses existing implementations instead of regenerating them. Retrieval searches the user's own repository first, then reusable code from other repositories when functionality is missing. Context assembly, structured output prompting and token budgeting keep generations on target, truncated responses are continued rather than lost, and trusted system instructions are isolated from untrusted user input. Finished apps publish through Cloudflare to a shared platform domain or the user's own domain.",
    deliverables: [
      "Repository-aware RAG code generation: code indexed at function and class level in FAISS, so the LLM reuses existing implementations instead of regenerating them.",
      "Two-stage retrieval that searches the user's own repository first, then reusable code from other repositories when functionality is missing.",
      "Context assembly, structured output prompting, token budgeting and continuation of truncated LLM responses.",
      "Prompt injection safeguards that isolate trusted system instructions from untrusted user input.",
      "Cloudflare publishing of generated apps to shared platform domains or users' custom domains.",
    ],
    stack: ["Python", "LLM APIs", "Embeddings", "FAISS", "Cloudflare"],
  },
  {
    slug: "impactline",
    name: "ImpactLine",
    headline: "Government spending, broken down and explained.",
    description:
      "Federal budget intelligence that turns federal and state government spending into searchable, AI-explained data. As primary backend author I built the Gemini line-item analysis and the economic data enrichment.",
    categories: ["LLM Applications", "Full Stack AI"],
    image: "/projects/impactline.webp",
    alt: "ImpactLine banner: \"Explore government spending, revenue, and fiscal data\" with the Capitol",
    year: 2026,
    company: "Vital Ventures",
    url: "https://www.impactline.org/",
    role: "Primary backend author",
    industry: "Public finance",
    challenge:
      "Government spending data is public but hard to read. USASpending splits budgets into thousands of line items, and the context that makes a number meaningful, such as population, prices and economic output, lives in separate Census, FRED and BEA datasets, each with its own rate limits.",
    idea:
      "Gemini analyses USASpending line items for FY2025 and FY2026 across 20+ budget functions and explains them in plain language. Each insight is enriched with Census, FRED and BEA data, and API keys rotate so ingestion stays within every provider's rate limits.",
    deliverables: [
      "Gemini line-item analysis of USASpending federal budgets for FY2025 and FY2026 across 20+ budget functions.",
      "Budget insights enriched with Census, FRED and BEA data, rotating API keys to stay within rate limits.",
    ],
    alsoBuilt: [
      "State fiscal data for Minnesota and Rhode Island",
      "City-level census data",
      "An accountability tracking system",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Google Gemini", "USASpending", "Census", "FRED", "BEA"],
  },
  {
    slug: "polylever",
    name: "Polylever",
    headline: "An AI code reviewer on every push, on the model you choose.",
    description:
      "An AI code review GitHub App that reviews code automatically on every push. I built it end to end as sole author: webhooks, the review pipeline, three LLM providers, OAuth and CI/CD.",
    categories: ["LLM Applications", "Full Stack AI"],
    image: "/projects/polylever.webp",
    alt: "PolyLever banner: \"AI code reviews for every push\" beside a diff",
    year: 2026,
    company: "Vital Ventures",
    url: "https://www.polylever.com/",
    role: "Sole author",
    industry: "Developer tools",
    challenge:
      "Code review is the bottleneck on small teams, and every team already has its preferred LLM provider. A reviewer had to run on every push without anyone triggering it, and couldn't be tied to a single model.",
    idea:
      "A GitHub App receives push webhooks, clones the repository, computes the diff and sends it for LLM review, storing the results per project. A pluggable provider factory supports Gemini, OpenAI and Anthropic, users sign in with Google or GitHub, and the service ships through Dockerized CI/CD.",
    deliverables: [
      "Webhook pipeline: a push triggers clone, diff and LLM review, and results are stored per project.",
      "Support for 3 LLM providers (Gemini, OpenAI, Anthropic) through a pluggable provider factory.",
      "Google and GitHub OAuth, and Dockerized CI/CD.",
    ],
    stack: [
      "Python", "FastAPI", "GitHub Apps", "Google Gemini", "OpenAI", "Anthropic", "PostgreSQL", "Docker", "GitHub Actions",
    ],
  },
  {
    slug: "chain-reach",
    name: "Chain Reach",
    headline: "Video verification before a creator gets paid.",
    description:
      "An influencer marketing platform where brands hire creators to promote products. I built the automated video verification that checks each submission for the required product before payout.",
    categories: ["Computer Vision"],
    image: "/projects/chain-reach.webp",
    alt: "The Chain Reach campaign dashboard with campaign stats and an ROI chart",
    year: 2025,
    company: "Persist Ventures",
    url: "https://www.chainreach.ai/",
    role: "Full Stack AI Engineer",
    industry: "Influencer marketing",
    challenge:
      "Brands pay creators to feature their products, but reviewing every submitted video by hand doesn't scale, and paying for a video that never shows the product is money lost.",
    idea:
      "AI video analysis checks each submission for the required product and attaches a confidence score. High-confidence submissions move straight to approval, while low-confidence ones go to a human reviewer before any payout, so automation clears the obvious cases and people decide the uncertain ones.",
    deliverables: [
      "Automated video verification that checks whether a creator's submission shows the required product.",
      "Confidence-based routing: high-confidence submissions move to approval, low-confidence ones go to human review before payout.",
    ],
    stack: ["AI video analysis", "Confidence scoring", "Workflow automation"],
  },
  {
    slug: "dynamic-traffic-control",
    name: "Dynamic Traffic Control",
    headline: "Adaptive signals with emergency priority. Published in Springer.",
    description:
      "An adaptive traffic signal system that reads live camera feeds and gives emergency vehicles priority. I was primary author of the Springer-published paper, and the project won ₹1,00,000 in funding from the KSV SSIP Cell.",
    categories: ["Computer Vision", "Machine Learning"],
    image: "/projects/dynamic-traffic-control.webp",
    alt: "Top-down diagram of a four-way junction: queued cars held at red while an ambulance, flagged as an emergency, gets a green light",
    year: 2024,
    company: "Academic project",
    role: "Primary author",
    industry: "Smart city & IoT",
    challenge:
      "Fixed-timer signals give every direction the same green light whether the road is empty or jammed, wasting time and fuel, and emergency vehicles get stuck in the queues that result. Signal timing had to follow real traffic, and an ambulance had to be able to override it.",
    idea:
      "A TensorFlow and OpenCV vision pipeline recognises vehicles in live camera feeds and estimates how busy each approach is. Raspberry Pi and ESP32 controllers turn that into signal timings, and a detected emergency vehicle gets an immediate green. The work became a Springer-published paper with me as primary author.",
    deliverables: [
      "Vehicle recognition on live camera feeds with TensorFlow and OpenCV.",
      "Adaptive signal timing driven by measured traffic.",
      "Emergency vehicle detection with signal priority.",
      "IoT signal controllers on Raspberry Pi and ESP32.",
      "Springer-published paper as primary author, and ₹1,00,000 in funding from the KSV SSIP Cell.",
    ],
    stack: ["Python", "TensorFlow", "OpenCV", "Raspberry Pi", "ESP32"],
  },
  {
    slug: "skychords",
    name: "SkyChords",
    headline: "AI melodies that follow music theory 90–94% of the time.",
    description:
      "An AI music generator with MIDI melody generation and audio streaming to a mobile app. 90–94% of its generated melodies followed music theory.",
    categories: ["Machine Learning", "Full Stack AI"],
    image: "/projects/skychords.webp",
    alt: "Piano-roll view of a generated melody over a C, Am, F, G chord progression, with a red playhead",
    year: 2024,
    company: "Personal project",
    role: "Sole developer",
    industry: "Music & creative AI",
    challenge:
      "Generated melodies are easy to make and hard to make musical: a sequence of notes can be statistically plausible and still ignore key, chords and rhythm. The output also had to be playable straight away on a phone.",
    idea:
      "A TensorFlow model generates melodies as MIDI, and 90–94% of what it produces follows music theory. A Flask backend serves generation requests and streams the audio to a React Native app for playback.",
    deliverables: [
      "TensorFlow melody generation model with MIDI output.",
      "90–94% of generated melodies following music theory.",
      "Flask backend for generation and audio streaming.",
      "React Native app for playback.",
    ],
    stack: ["Python", "TensorFlow", "Flask", "React Native"],
  },
  {
    slug: "vehicle-counting",
    name: "Vehicle Counting",
    headline: "Counts cars and clocks their speed from plain video.",
    description:
      "Counts vehicles and estimates their speed from video using YOLOv8 detection and centroid tracking, with speed calibrated from the frame rate and a reference distance.",
    categories: ["Computer Vision"],
    image: "/projects/vehicle-counting.webp",
    alt: "Three-lane road seen from above, each car in a tracking box labelled with its id and speed, crossing a red counting line",
    company: "Personal project",
    role: "Sole developer",
    industry: "Traffic analytics",
    challenge:
      "Traffic counts and speed checks usually need dedicated sensors. The goal was to get both from an ordinary video of a road.",
    idea:
      "YOLOv8 detects vehicles in each frame and centroid tracking follows each one across frames, so a vehicle is counted once as it crosses the counting line. Speed comes from the distance a vehicle covers between frames, calibrated with the video's frame rate and a known reference distance on the road.",
    deliverables: [
      "YOLOv8 vehicle detection with Ultralytics.",
      "Centroid tracking that counts each vehicle once.",
      "Speed estimation calibrated from frame rate and a reference distance.",
    ],
    stack: ["Python", "YOLOv8", "Ultralytics", "OpenCV"],
  },
  {
    slug: "phishy",
    name: "Phishy",
    headline: "Spots phishing websites with 92% accuracy.",
    description:
      "Phishing website detection with Random Forest and Decision Tree classifiers, reaching 92% accuracy.",
    categories: ["Machine Learning"],
    image: "/projects/phishy.webp",
    alt: "A suspicious login URL flagged in red, its extracted features feeding a decision tree that ends in phishing",
    company: "Personal project",
    role: "Sole developer",
    industry: "Cybersecurity",
    challenge:
      "Phishing sites copy real ones closely enough to fool people, and blocklists only catch a site after it has been reported. A classifier can judge a site on its own characteristics instead.",
    idea:
      "Random Forest and Decision Tree classifiers in scikit-learn, trained on website data prepared with Pandas, label a site as phishing or legitimate, reaching 92% accuracy.",
    deliverables: [
      "Random Forest and Decision Tree classifiers for phishing detection.",
      "92% classification accuracy.",
      "Data preparation and model evaluation with Pandas and scikit-learn.",
    ],
    stack: ["Python", "scikit-learn", "Pandas"],
  },
];

/**
 * Work that doesn't get its own case study: shared platform engineering and
 * smaller backends. Shown as a list on /work.
 */
export interface MoreWork {
  name: string;
  what: string;
  company: string;
  role: string;
  built: string;
  stack: string;
}

export const moreWork: MoreWork[] = [
  {
    name: "Platform engineering",
    what: "Shared backend and DevOps across Margentra, Pump Gym, VibesCoded and Chain Reach",
    company: "Persist Ventures",
    role: "Across 4 products",
    built:
      "Authentication and access control with JWT, OAuth2/PKCE, RBAC and refresh tokens; CI/CD with automated tests, Docker images, Kubernetes deployments and rollbacks; health checks, latency and AI usage monitoring, and alerting.",
    stack: "JWT, OAuth2/PKCE, Docker, Kubernetes, GitHub Actions",
  },
  {
    name: "DocuAction",
    what: "Documentary social-impact platform",
    company: "Vital Ventures",
    role: "Near-sole backend author",
    built:
      "TMDB documentary catalog, community forums, role-based creator ownership verification and a Gemini action matchmaker.",
    stack: "FastAPI, PostgreSQL, TMDB API, Gemini, Redis",
  },
  {
    name: "Ballot Buddy",
    what: "Voter information platform",
    company: "Vital Ventures",
    role: "Primary backend author",
    built:
      "FEC and Congress.gov data sync, Gemini candidate scoring, and a candidate data scraper with local LLM validation.",
    stack: "FastAPI, PostgreSQL, FEC API, Gemini, Ollama",
  },
  {
    name: "Valiant Ventures",
    what: "Sports analytics platform for NBA, NFL and MLB",
    company: "Vital Ventures",
    role: "Contributor",
    built:
      "ESPN and Sportradar API clients with caching, sport-specific scoring models, and follow and strategy-sharing features.",
    stack: "FastAPI, PostgreSQL, ESPN API, Sportradar API",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const idx = projects.findIndex((p) => p.slug === slug);
  return projects[(idx + 1) % projects.length];
}

export const services = [
  "LLM Applications",
  "Computer Vision",
  "Machine Learning",
  "Document AI",
] as const;

export const budgets = [
  "Under $5k",
  "$5k – $15k",
  "$15k – $30k",
  "$30k – $50k",
  "$50k+",
] as const;

export const timelines = [
  "Less than 1 month",
  "1 – 3 months",
  "3 – 6 months",
  "6+ months",
  "Not sure yet",
] as const;

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We dig into your problem, your data, and your constraints. Research, prototyping, feasibility analysis — whatever it takes to find the right approach.",
  },
  {
    number: "02",
    title: "Architect",
    description:
      "We define the system design: model selection, data pipeline, infrastructure, and integration points. This is the blueprint that guides everything.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "We develop, iterate, and optimise. From model training to API endpoints to deployment pipelines — every component is built for production.",
  },
  {
    number: "04",
    title: "Deploy",
    description:
      "We deliver containerised, monitored, production-ready systems with CI/CD, health checks, and documentation. Then we measure real-world performance.",
  },
] as const;

export const clients = [
  "Persist Ventures",
  "CloudSpikes MultiCloud",
  "LDRP Institute of Technology",
  "Government Polytechnic Ahmedabad",
  "KSV SSIP Cell",
  "Springer Publications",
] as const;

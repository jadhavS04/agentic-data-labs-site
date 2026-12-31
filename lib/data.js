export const FORM = "https://formspree.io/f/mrpqkwde";
export const EMAIL = "hello@agenticdatalabs.in";
export const BUILDER = "Shubham Jadhav";
export const LAB_LABEL = "Independent Applied AI Engineering Lab / Portfolio Sandbox";
export const GITHUB_PROFILE = "https://github.com/jadhavS04";
export const SOCIAL = [["GitHub", "https://github.com/jadhavS04"]];

export const slug = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const SOL = [
  ["Agentic AI", "Tool-using AI workflows with explicit state, retries, and human-approval gates.", ["Task planning & tool calling", "Guardrails & approval gates", "Structured JSON extraction"], ["Python", "LangGraph", "Gemini API", "FastAPI"]],
  ["Multi-Agent Systems", "Coordinated task routing across specialized prompts and deterministic validators.", ["Model routing by tier", "Quota & credit reservations", "Telemetry & error recovery"], ["LangGraph", "Python", "PostgreSQL"]],
  ["Chatbots", "Knowledge-grounded Q&A prototypes backed by document chunking and retrieval.", ["Document retrieval", "Grounded citations", "Streaming FastAPI APIs"], ["Python", "FastAPI", "React", "Vector DB"]],
  ["Voice AI", "Real-time speech-to-intent workflow experiments and structured call transcripts.", ["Audio transcription", "Calendar slot matching", "Structured call logs"], ["Python", "Speech AI"]],
  ["NLP", "Resume parsing, entity extraction, and keyword-gap matching against job descriptions.", ["PDF text extraction", "Email regex & validation", "Skill-gap scoring"], ["Python", "pypdf", "Transformers", "spaCy"]],
  ["Computer Vision", "Vision-model extraction pipelines turning unstructured job screenshots into schema JSON.", ["Image byte validation", "Gemini Vision extraction", "Fallback parsing"], ["Gemini Vision", "Pillow", "OpenCV"]],
  ["Data Engineering", "Relational PostgreSQL schemas, migrations, and isolated per-user object storage.", ["SQLite-to-Postgres adapters", "Advisory transaction locks", "Private S3/Supabase storage"], ["PostgreSQL", "Python", "SQL", "Docker"]],
  ["Data Analysis", "Pipeline breakdown metrics, skill-match analytics, and CSV export tooling.", ["Application funnel KPIs", "Score distribution analytics", "CSV exports"], ["SQL", "Python", "React"]],
  ["Production AI Systems", "End-to-end cloud deployment with auth, webhooks, rate limits, and automated pytest suites.", ["Session & OAuth security", "Idempotent Razorpay webhooks", "Automated CI & pytest"], ["FastAPI", "Next.js", "Docker", "pytest"]],
];

export const PROD = [
  ["Apliora AI", "Live full-stack AI career workspace (apliora.agenticdatalabs.in): extracts job details from screenshots via Gemini Vision, scores PDF resume fit, and sends human-approved Gmail outreach.", ["Vision screenshot extraction", "PDF resume fit & skill gaps", "Human-approved Gmail OAuth & billing"], ["FastAPI", "React", "Gemini", "PostgreSQL"]],
  ["Voice Agent", "Prototype voice workflow handling intent classification, slot lookup, and structured transcripts.", ["Speech transcription", "Calendar lookup flow", "Call summary logging"], ["Python", "Speech AI"]],
  ["Data Analyst Agent", "Experimental SQL + Python agent translating structured datasets into summary insights.", ["Data profiling", "Automated query flow", "Structured summaries"], ["Python", "LangGraph"]],
  ["Website Manager", "Experimental knowledge-base assistant prototype for searchable technical documentation.", ["FAQ retrieval", "Document search", "REST integration"], ["FastAPI", "React"]],
  ["Marketing Agent", "Structured content-drafting workflow prototype with mandatory human review steps.", ["Draft generation", "Editorial review state", "Human approval"], ["Python", "LangChain"]],
];

export const PRODUCT_URLS = {
  "Apliora AI": "https://apliora.agenticdatalabs.in",
};

export const PRODUCT_REPOS = {
  "Apliora AI": "https://github.com/jadhavS04/job-email-agent",
  "Agentic Data Labs": "https://github.com/jadhavS04/agentic-data-labs-site",
};

export const TECH = ["Python", "FastAPI", "PostgreSQL", "Next.js", "React", "Gemini API", "LangGraph", "Docker", "Cloudflare Workers", "pytest", "SQL", "OpenCV"];

export const SECTIONS = {
  solutions: {
    title: "Engineering Stack",
    lead: "Core applied AI and backend engineering domains explored in this independent lab and portfolio sandbox.",
    items: SOL,
    label: "Implementation areas",
  },
  products: {
    title: "Portfolio Projects",
    lead: "Shipped systems and technical prototypes built in this portfolio sandbox.",
    items: PROD,
    label: "Key capabilities",
  },
};

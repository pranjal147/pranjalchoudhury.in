export const profile = {
  name: "Pranjal Choudhury",
  roles: ["AI Engineer", "ML Engineer", "Forward Deployed Engineer"],
  location: "Chennai, India",
  email: "cpranjal87@gmail.com",
  linkedin: "https://www.linkedin.com/in/pranjal-choudhury-397207191/",
  github: "https://github.com/pranjal147",
  resumeUrl: "/Pranjal_Choudhury_Resume.pdf",
  tagline:
    "I build agentic platforms and self-healing ML infrastructure that ship code, catch failures, and explain themselves — with no human in the loop.",
};

export const depthStatement = {
  kicker: "Range",
  heading: "From transformer math to production infra.",
  body: "I don't just call APIs. I can derive attention and backprop on paper, and I can also get the resulting system through code review, past a rollout gate, and in front of real traffic — with the loops and harnesses that keep it running unattended.",
};

export const depthLadder = [
  {
    layer: "Theory",
    title: "Transformers, on paper",
    description:
      "Attention, backprop, and optimization derived by hand before they're ever written as PyTorch — so debugging a model is reasoning, not guessing.",
  },
  {
    layer: "Modeling",
    title: "Fine-tuning & retrieval",
    description:
      "Prompt/context engineering, embeddings, RAG, and fine-tuning — mT5, Whisper, and LLMs adapted to real, messy, domain data.",
  },
  {
    layer: "Loop engineering",
    title: "Agent loops that terminate",
    description:
      "Designing the perceive → plan → act → observe cycle an agent runs inside: retry and backoff policy, guardrails, convergence and stop conditions — so it makes progress instead of spiraling.",
  },
  {
    layer: "Harness engineering",
    title: "The scaffolding around the model",
    description:
      "Building the harness an agent executes in — tool access, context and memory management, sandboxing, permission boundaries — the difference between a demo and something you can trust unattended.",
  },
  {
    layer: "Distributed systems",
    title: "Multi-agent, at scale",
    description:
      "Agents running in isolated Kubernetes sidecars, coordinated over knowledge graphs and vector retrieval, reindexed continuously — 37 repos deep.",
  },
  {
    layer: "Production",
    title: "Code that ships",
    description:
      "CI/CD, contract validation, automatic rollback, observability — the unglamorous plumbing that decides whether any of the above survives contact with real traffic.",
  },
];

export const heroStats = [
  { value: "37", label: "repos automated by FIOS agents" },
  { value: "192", label: "tests passing to production" },
  { value: "800+", label: "views/procs migrated in 1 week" },
];

export const capabilities = [
  {
    index: "01",
    title: "Agentic delivery platforms",
    description:
      "Design LLM-agent systems that ingest change requests, generate code across dozens of repos, and open merge requests autonomously — with impact analysis and rollback built in.",
    stat: { value: "37", label: "product repos under agent delivery" },
  },
  {
    index: "02",
    title: "Self-healing ML infra",
    description:
      "Build closed-loop MLOps platforms on Kubernetes with drift detection, automated rollback, and LLM-generated root-cause summaries for every remediation.",
    stat: { value: "0", label: "human interventions required" },
  },
  {
    index: "03",
    title: "Knowledge-grounded retrieval",
    description:
      "Fuse graph databases with vector retrieval — Neo4j service-relationship graphs plus pgvector/Pinecone — continuously reindexed for agents running in isolated sidecars.",
    stat: { value: "2", label: "retrieval backends fused per system" },
  },
  {
    index: "04",
    title: "High-stakes data migration",
    description:
      "Move production reporting layers between databases fast and safely, with reconciliation validators that check parity at row-level scale before cutover.",
    stat: { value: "1M", label: "row batches checksummed for parity" },
  },
];

export const process = [
  {
    index: "01",
    title: "Understand",
    description:
      "Sit with the failure mode, the change request, or the messy data first. Most delivery risk gets removed before a line of code is written.",
  },
  {
    index: "02",
    title: "Build",
    description:
      "Ship the smallest system that closes the loop end to end — agent, pipeline, or migration — then harden it with tests, contracts, and telemetry.",
  },
  {
    index: "03",
    title: "Operate & scale",
    description:
      "Put it in front of real usage, watch what breaks, and automate the recovery so the next failure fixes itself instead of paging someone.",
  },
];

export const experience = [
  {
    org: "Uncia Technologies",
    role: "AI Developer",
    meta: "Fintech Lending SaaS · Chennai, India",
    period: "Jul '25 – Present",
    status: "OPERATIONAL",
    highlights: [
      "Architected FIOS, an agentic platform that automates the software delivery lifecycle end to end — from Jira change request to passing tests on Amazon EKS.",
      "Built the delivery-governance layer: AST/dependency-graph impact analysis, pre-merge contract validation, atomic multi-repo merges with automatic rollback.",
      "Engineered the knowledge-grounding backbone: Neo4j service graphs fused with pgvector/Pinecone, reindexed via Celery Beat, agents running in isolated K8s sidecars.",
      "Led a customer-facing MSSQL → PostgreSQL migration: 800+ views and procedures in 1 week against a 4-month estimate, ending a delay costing ₹15L/month.",
      "Built ML anomaly detection over lending portfolios (Isolation Forest, XGBoost, LightGBM + SHAP) for credit and ops teams.",
      "Designed and delivered a 5-day AI bootcamp for 30+ engineers on RAG, agents, and fine-tuning; mentored 2 interns.",
    ],
  },
  {
    org: "Uncia Technologies",
    role: "Technology Intern, AI/ML",
    meta: "Fintech Lending SaaS · Chennai, India",
    period: "Feb '25 – Jun '25",
    status: "COMPLETE",
    highlights: [
      "Engineered a Snowflake star-schema warehouse and ETL pipelines behind the customer analytics stack; deployed Metabase with JWT SSO embedding.",
      "Shipped a Natural Language-to-SQL microservice and an AI Business Rule Converter (PDF credit policies → structured JSON) to production.",
      "Built an OCR invoice-extraction service for an SBI Mumbai engagement — 15 structured fields per invoice in under 5 seconds.",
    ],
  },
  {
    org: "IIT Madras",
    role: "Data Analyst Intern",
    meta: "Chennai, India",
    period: "Jan '24 – May '24",
    status: "COMPLETE",
    highlights: [
      "Built Metabase dashboards and PostgreSQL pipelines giving academic operations near real-time visibility into student engagement and course progression.",
    ],
  },
];

export const projects = [
  {
    name: "SentinelOps",
    category: "Self-healing ML platform",
    description:
      "A closed-loop AIOps platform on Kubernetes (k3d) with KServe model serving, MLflow tracking, and Prometheus telemetry — detects drift and triggers automated rollback via ArgoCD with no human intervention. Integrates the Claude API for diagnostic reasoning over failure signals.",
    tags: ["Kubernetes", "KServe", "MLflow", "Prometheus", "ArgoCD", "Claude API"],
    link: "https://github.com/pranjal147/sentinelops",
  },
  {
    name: "Hindi Disfluency Restoration",
    category: "ASR + NLG pipeline",
    description:
      "Fuses Whisper-medium-Hindi acoustic embeddings with a fine-tuned mT5 seq2seq model to reconstruct disfluent transcripts, with programmatically generated training labels evaluated on WER.",
    tags: ["Whisper", "mT5", "ASR", "Seq2Seq", "NLG"],
    link: "https://github.com/pranjal147",
  },
  {
    name: "FIOS",
    category: "Agentic delivery platform · Uncia Technologies",
    description:
      "Agentic platform automating the software delivery lifecycle — LLM agents ingest Jira change requests, generate code across 37 product repositories, and raise GitLab merge requests autonomously.",
    tags: ["LLM Agents", "GitLab CI/CD", "AST Analysis", "AWS EKS"],
    link: null,
  },
];

export const techStack = {
  "CI/CD & DevOps": [
    { name: "GitLab CI/CD", icon: "gitlab" },
    { name: "ArgoCD", icon: "argo" },
    { name: "Kubernetes", icon: "kubernetes" },
    { name: "AWS EKS", icon: "aws" },
    { name: "k3d", icon: "kubernetes" },
    { name: "Docker", icon: "docker" },
    { name: "Helm", icon: "helm" },
    { name: "Git", icon: "git" },
  ],
  "Cloud & Observability": [
    { name: "AWS (EKS, EC2, S3)", icon: "aws" },
    { name: "Prometheus", icon: "prometheus" },
    { name: "MLflow", icon: "mlflow" },
    { name: "KServe", icon: "kserve" },
    { name: "Linux", icon: "linux" },
    { name: "Bash", icon: "bash" },
  ],
  "AI & Agents": [
    { name: "LLM Agent Frameworks", icon: "llm" },
    { name: "RAG", icon: "rag" },
    { name: "Vector Retrieval", icon: "vector" },
    { name: "Claude Code", icon: "claudecode" },
    { name: "Cursor", icon: "cursor" },
    { name: "Manus AI", icon: "manus" },
    { name: "Prompt Engineering", icon: "prompt" },
  ],
  Languages: [
    { name: "Python", icon: "python" },
    { name: "SQL", icon: "sql" },
    { name: "Bash", icon: "bash" },
    { name: "TypeScript", icon: "typescript" },
    { name: "JavaScript", icon: "javascript" },
    { name: "Java", icon: "java" },
  ],
  Data: [
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "MSSQL", icon: "mssql" },
    { name: "MySQL", icon: "mysql" },
    { name: "Snowflake", icon: "snowflake" },
    { name: "Neo4j", icon: "neo4j" },
    { name: "pgvector", icon: "pgvector" },
    { name: "Pinecone", icon: "pinecone" },
    { name: "Redis", icon: "redis" },
    { name: "dbt", icon: "dbt" },
    { name: "FastAPI", icon: "fastapi" },
    { name: "Celery", icon: "celery" },
  ],
};

export const achievements = [
  {
    title: "Exceeding Expectation",
    detail: "Uncia FY 2025–26 annual performance review, AI Developer",
  },
  {
    title: "AWS Machine Learning Scholarship",
    detail: "2021",
  },
  {
    title: "Ishan Uday Special Scholarship",
    detail: "Ministry of Education, Govt. of India, 2020",
  },
  {
    title: "OIL India Merit Scholarship",
    detail: "2018, 2020",
  },
  {
    title: "Engineering blog & workshops",
    detail: "Co-authored Uncia's blog on multi-agent orchestration; led 2 internal AI workshops",
  },
  {
    title: "Deputy Secretary, Saranda House",
    detail: "IIT Madras, 2021–22 · Sports Core, Paradox '22 (2300+ participants)",
  },
];

export const education = {
  org: "Indian Institute of Technology Madras",
  degree: "B.S. Data Science and Applications",
  period: "2021 – 2025",
  meta: "CGPA: 8.2/10",
  coursework: [
    "Large Language Models",
    "Machine Learning Techniques & Practice",
    "Deep Learning",
    "Data Structures & Algorithms",
    "AI: Search Methods for Problem Solving",
    "Software Testing",
    "Software Engineering",
    "DBMS",
    "Big Data",
  ],
};

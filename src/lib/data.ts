export const profile = {
  name: "Pranjal Choudhury",
  roles: ["AI Engineer", "ML Engineer", "Forward Deployed Engineer"],
  location: "Chennai, India",
  email: "cpranjal87@gmail.com",
  linkedin: "https://www.linkedin.com/in/pranjal-choudhury-397207191/",
  github: "https://github.com/pranjal147",
  resumeUrl: "/Pranjal_Choudhury_Resume.pdf",
  tagline:
    "I build agentic platforms and self-healing ML infrastructure that ship code, catch failures, and explain themselves.",
};

export const depthStatement = {
  kicker: "Range",
  heading: "From transformer math to production infra.",
  body: "I don't just call APIs. I can derive attention and backprop on paper, and I can also get the resulting system through code review, past a rollout gate, and in front of real traffic — with the loops and harnesses that keep it running unattended.",
};

export const depthLadder = [
  { layer: "Theory" },
  { layer: "Modeling" },
  { layer: "Loop engineering" },
  { layer: "Harness engineering" },
  { layer: "Distributed systems" },
  { layer: "Production" },
];

export const heroStats = [
  { value: "37", label: "repos automated by FIOS agents" },
  { value: "800+", label: "views/procs migrated in 1 week vs. 4-month estimate" },
  { value: "₹15L/mo", label: "delay cost eliminated" },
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
    name: "FIOS",
    category: "Agentic delivery platform · Uncia Technologies",
    problem:
      "Engineering changes routinely touched multiple product repositories, making implementation, validation, and deployment slow and error-prone.",
    built:
      "LLM agents ingest Jira change requests and generate code across repositories, backed by AST/dependency-graph impact analysis, pre-merge contract validation, and atomic multi-repo merges with automatic rollback. The retrieval layer fuses Neo4j service-relationship graphs with pgvector/Pinecone, reindexed continuously for agents running in isolated Kubernetes sidecars.",
    scale: "37 product repositories · AWS EKS · GitLab CI/CD",
    impact:
      "Delivery workflow automated end to end — from Jira change request to a validated, gated GitLab merge request.",
    tags: ["LLM Agents", "GitLab CI/CD", "AST Analysis", "AWS EKS", "Neo4j", "pgvector"],
    link: null,
  },
  {
    name: "SentinelOps",
    category: "Self-healing ML platform",
    problem:
      "ML inference platforms need to detect failures — latency spikes, drift, resource exhaustion — and respond before they become incidents.",
    built:
      "A closed-loop AIOps platform on Kubernetes (k3d) with KServe model serving, MLflow tracking, and Prometheus telemetry. Integrates the Claude API for diagnostic reasoning over failure signals.",
    scale: "Kubernetes · KServe · MLflow · Prometheus · ArgoCD",
    impact: "Detects drift and triggers automated rollback via ArgoCD with no human intervention.",
    tags: ["Kubernetes", "KServe", "MLflow", "Prometheus", "ArgoCD", "Claude API"],
    link: "https://github.com/pranjal147/sentinelops",
  },
  {
    name: "Hindi Disfluency Restoration",
    category: "ASR + NLG pipeline",
    problem:
      "Restoring disfluencies in Hindi speech transcripts while preserving semantic content, with no off-the-shelf labeled dataset available.",
    built:
      "Whisper-medium-Hindi acoustic embeddings fused with a fine-tuned mT5 seq2seq model, trained on programmatically generated disfluency labels.",
    scale: "Whisper-medium-Hindi · mT5",
    impact: "Evaluated on Word Error Rate against the reconstructed transcripts.",
    tags: ["Whisper", "mT5", "ASR", "Seq2Seq", "NLG"],
    link: null,
  },
];

export const techStack = {
  "CI/CD & DevOps": [
    { name: "GitLab CI/CD", icon: "gitlab" },
    { name: "ArgoCD", icon: "argo" },
    { name: "Kubernetes", icon: "kubernetes" },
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
    title: "Engineering blog & workshops",
    detail: "Co-authored Uncia's blog on multi-agent orchestration; led 2 internal AI workshops",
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

import {
  SiPython,
  SiPostgresql,
  SiDocker,
  SiKubernetes,
  SiPrometheus,
  SiMlflow,
  SiGnubash,
  SiLinux,
  SiGitlab,
  SiGit,
  SiArgo,
  SiHelm,
  SiClaudecode,
  SiCursor,
  SiTypescript,
  SiJavascript,
  SiOpenjdk,
  SiMysql,
  SiSnowflake,
  SiNeo4J,
  SiRedis,
  SiFastapi,
  SiCelery,
} from "react-icons/si";
import type { IconType } from "react-icons";

const iconMap: Record<string, IconType> = {
  python: SiPython,
  postgresql: SiPostgresql,
  docker: SiDocker,
  kubernetes: SiKubernetes,
  prometheus: SiPrometheus,
  mlflow: SiMlflow,
  bash: SiGnubash,
  linux: SiLinux,
  gitlab: SiGitlab,
  git: SiGit,
  argo: SiArgo,
  helm: SiHelm,
  claudecode: SiClaudecode,
  cursor: SiCursor,
  typescript: SiTypescript,
  javascript: SiJavascript,
  java: SiOpenjdk,
  mysql: SiMysql,
  snowflake: SiSnowflake,
  neo4j: SiNeo4J,
  redis: SiRedis,
  fastapi: SiFastapi,
  celery: SiCelery,
};

const fallbackLabel: Record<string, string> = {
  aws: "AWS",
  kserve: "KS",
  llm: "LLM",
  rag: "RAG",
  vector: "VEC",
  manus: "MAN",
  prompt: "PE",
  sql: "SQL",
  mssql: "MSSQL",
  pgvector: "PGV",
  pinecone: "PC",
  dbt: "DBT",
};

export function TechIcon({
  iconKey,
  size = 20,
  className = "",
}: {
  iconKey: string;
  size?: number;
  className?: string;
}) {
  const Icon = iconMap[iconKey];

  if (Icon) {
    return <Icon size={size} className={className} />;
  }

  const label = fallbackLabel[iconKey] ?? iconKey.slice(0, 3).toUpperCase();

  return (
    <span
      className={`flex items-center justify-center font-mono font-bold text-accent ${className}`}
      style={{ fontSize: size * 0.34 }}
    >
      {label}
    </span>
  );
}

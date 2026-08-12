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
import { FaAws } from "react-icons/fa";
import { DiMsqlServer } from "react-icons/di";
import { TbVector } from "react-icons/tb";
import { Bot, Database, Search, Server, Sparkles, Terminal, Boxes, Workflow } from "lucide-react";
import type { IconType } from "react-icons";
import type { ComponentType } from "react";

const iconMap: Record<string, IconType | ComponentType<{ size?: number; className?: string }>> = {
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
  aws: FaAws,
  mssql: DiMsqlServer,
  vector: TbVector,
  // No real logo exists for these — a generic representative icon reads
  // more intentional than a cryptic 2-3 letter abbreviation.
  kserve: Server,
  llm: Bot,
  rag: Search,
  manus: Sparkles,
  prompt: Terminal,
  pgvector: Database,
  pinecone: Boxes,
  dbt: Workflow,
  sql: Database,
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
  const Icon = iconMap[iconKey] ?? Boxes;
  return <Icon size={size} className={className} />;
}

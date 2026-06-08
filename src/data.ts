export type Role = "operator" | "engineer" | "viewer";
export type TaskStatus = "queued" | "running" | "review" | "complete" | "blocked";
export type ResourceStatus = "healthy" | "degraded" | "provisioning";

export interface Persona {
  id: string;
  name: string;
  role: Role;
  permissions: string[];
}

export interface Workspace {
  id: string;
  name: string;
  region: string;
  complianceMode: string;
}

export interface Project {
  id: string;
  workspaceId: string;
  name: string;
  environment: "sandbox" | "staging" | "production-like";
  health: ResourceStatus;
  agentGoal: string;
}

export interface InfraTask {
  id: string;
  projectId: string;
  title: string;
  ownerRole: Role;
  status: TaskStatus;
  risk: "low" | "medium" | "high";
  etaMinutes: number;
}

export interface Resource {
  id: string;
  projectId: string;
  type: string;
  name: string;
  status: ResourceStatus;
  monthlyEstimate: number;
}

export interface DeployEvent {
  id: string;
  projectId: string;
  at: string;
  actor: string;
  summary: string;
  result: "planned" | "applied" | "verified";
}

export interface Integration {
  id: string;
  workspaceId: string;
  name: string;
  kind: string;
  status: "mocked" | "offline" | "ready";
  note: string;
}

export interface LogLine {
  id: string;
  projectId: string;
  level: "info" | "warn" | "error";
  message: string;
}

export const personas: Persona[] = [
  {
    id: "p-operator",
    name: "Riley Ops",
    role: "operator",
    permissions: ["triage tasks", "approve mock deploys", "view all logs"]
  },
  {
    id: "p-engineer",
    name: "Avery Build",
    role: "engineer",
    permissions: ["edit project intent", "run mock deploys", "resolve engineering tasks"]
  },
  {
    id: "p-viewer",
    name: "Morgan Audit",
    role: "viewer",
    permissions: ["read dashboards", "export synthetic status"]
  }
];

export const workspaces: Workspace[] = [
  {
    id: "w-demo",
    name: "Northstar Lab",
    region: "local-sim/us-west",
    complianceMode: "non-regulated demo"
  },
  {
    id: "w-growth",
    name: "Growth Sandbox",
    region: "local-sim/eu-central",
    complianceMode: "synthetic-only"
  }
];

export const projects: Project[] = [
  {
    id: "proj-api",
    workspaceId: "w-demo",
    name: "Agent API Runtime",
    environment: "staging",
    health: "healthy",
    agentGoal: "Keep a TypeScript API service deployable with mocked queues, storage, and observability."
  },
  {
    id: "proj-data",
    workspaceId: "w-demo",
    name: "Synthetic Data Plane",
    environment: "sandbox",
    health: "provisioning",
    agentGoal: "Prepare isolated demo data resources for local scenario testing."
  },
  {
    id: "proj-web",
    workspaceId: "w-growth",
    name: "Workspace Portal",
    environment: "production-like",
    health: "degraded",
    agentGoal: "Coordinate frontend rollout checks without touching any real cloud service."
  }
];

export const tasks: InfraTask[] = [
  {
    id: "task-queue",
    projectId: "proj-api",
    title: "Generate mock queue topology",
    ownerRole: "engineer",
    status: "running",
    risk: "medium",
    etaMinutes: 14
  },
  {
    id: "task-policy",
    projectId: "proj-api",
    title: "Review local access policy diff",
    ownerRole: "operator",
    status: "review",
    risk: "high",
    etaMinutes: 8
  },
  {
    id: "task-seed",
    projectId: "proj-data",
    title: "Seed synthetic records",
    ownerRole: "engineer",
    status: "queued",
    risk: "low",
    etaMinutes: 5
  },
  {
    id: "task-observe",
    projectId: "proj-web",
    title: "Investigate simulated latency alert",
    ownerRole: "operator",
    status: "blocked",
    risk: "medium",
    etaMinutes: 22
  }
];

export const resources: Resource[] = [
  { id: "res-api", projectId: "proj-api", type: "Service", name: "api-runtime", status: "healthy", monthlyEstimate: 42 },
  { id: "res-cache", projectId: "proj-api", type: "Cache", name: "session-cache", status: "healthy", monthlyEstimate: 18 },
  { id: "res-warehouse", projectId: "proj-data", type: "Database", name: "synthetic-warehouse", status: "provisioning", monthlyEstimate: 31 },
  { id: "res-cdn", projectId: "proj-web", type: "Edge", name: "portal-edge", status: "degraded", monthlyEstimate: 24 }
];

export const deployEvents: DeployEvent[] = [
  { id: "dep-1", projectId: "proj-api", at: "09:10", actor: "local agent", summary: "Planned mock service graph", result: "planned" },
  { id: "dep-2", projectId: "proj-api", at: "09:22", actor: "Avery Build", summary: "Applied sandbox-only deploy manifest", result: "applied" },
  { id: "dep-3", projectId: "proj-api", at: "09:31", actor: "Riley Ops", summary: "Verified synthetic health checks", result: "verified" },
  { id: "dep-4", projectId: "proj-web", at: "10:04", actor: "local agent", summary: "Paused rollout after simulated latency warning", result: "planned" }
];

export const integrations: Integration[] = [
  { id: "int-git", workspaceId: "w-demo", name: "Git provider", kind: "source", status: "mocked", note: "Static repository metadata only" },
  { id: "int-cloud", workspaceId: "w-demo", name: "Cloud account", kind: "infrastructure", status: "offline", note: "No access tokens requested or used" },
  { id: "int-alerts", workspaceId: "w-growth", name: "Incident feed", kind: "observability", status: "mocked", note: "Synthetic alerts generated locally" }
];

export const logs: LogLine[] = [
  { id: "log-1", projectId: "proj-api", level: "info", message: "agent planned dependency graph from seeded project intent" },
  { id: "log-2", projectId: "proj-api", level: "warn", message: "mock policy diff requires operator approval before completion" },
  { id: "log-3", projectId: "proj-data", level: "info", message: "synthetic dataset contains 240 generated rows" },
  { id: "log-4", projectId: "proj-web", level: "error", message: "simulated latency budget exceeded in local scenario" }
];

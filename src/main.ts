import {
  deployEvents,
  integrations,
  logs,
  personas,
  projects,
  resources,
  tasks as initialTasks,
  workspaces,
  type InfraTask,
  type Project,
  type Role,
  type TaskStatus
} from "./data";
import "./styles.css";

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("App root not found");
}

const appRoot: HTMLDivElement = app;

let selectedPersonaId = personas[0].id;
let selectedWorkspaceId = workspaces[0].id;
let selectedProjectId = projects[0].id;
let tasks: InfraTask[] = initialTasks.map((task) => ({ ...task }));

const taskOrder: TaskStatus[] = ["queued", "running", "review", "complete", "blocked"];

function selectedProject(): Project {
  const project = projects.find((item) => item.id === selectedProjectId);
  return project ?? projects[0];
}

function canManageTask(role: Role, task: InfraTask): boolean {
  return role === "operator" || (role === "engineer" && task.ownerRole === "engineer");
}

function nextStatus(status: TaskStatus): TaskStatus {
  const index = taskOrder.indexOf(status);
  return taskOrder[(index + 1) % taskOrder.length];
}

function projectMetrics(projectId: string) {
  const projectTasks = tasks.filter((task) => task.projectId === projectId);
  const projectResources = resources.filter((resource) => resource.projectId === projectId);
  const completeTasks = projectTasks.filter((task) => task.status === "complete").length;
  const spend = projectResources.reduce((total, resource) => total + resource.monthlyEstimate, 0);
  const highRisk = projectTasks.filter((task) => task.risk === "high").length;

  return { projectTasks, projectResources, completeTasks, spend, highRisk };
}

function render() {
  const persona = personas.find((item) => item.id === selectedPersonaId) ?? personas[0];
  const workspace = workspaces.find((item) => item.id === selectedWorkspaceId) ?? workspaces[0];
  const workspaceProjects = projects.filter((project) => project.workspaceId === workspace.id);
  if (!workspaceProjects.some((project) => project.id === selectedProjectId)) {
    selectedProjectId = workspaceProjects[0]?.id ?? projects[0].id;
  }
  const project = selectedProject();
  const metrics = projectMetrics(project.id);
  const workspaceIntegrations = integrations.filter((integration) => integration.workspaceId === workspace.id);
  const projectDeploys = deployEvents.filter((event) => event.projectId === project.id);
  const projectLogs = logs.filter((log) => log.projectId === project.id);

  appRoot.innerHTML = `
    <main class="shell">
      <section class="hero">
        <div>
          <p class="eyebrow">Clean-room local simulation</p>
          <h1>Agent-native infrastructure command center</h1>
          <p class="lede">A synthetic TypeScript demo for onboarding teams, shaping infrastructure intent, coordinating role-aware tasks, and observing mocked deploys without touching real cloud systems.</p>
        </div>
        <aside class="notice">
          <strong>Unaffiliated demo.</strong>
          <span>No trademarks, logos, proprietary assets, real providers, credentials, or production infrastructure are used.</span>
        </aside>
      </section>

      <section class="panel onboarding">
        <div>
          <p class="eyebrow">Onboarding</p>
          <h2>Choose local workspace context</h2>
        </div>
        <label>
          Persona
          <select id="persona-select">${personas.map((item) => `<option value="${item.id}" ${item.id === persona.id ? "selected" : ""}>${item.name} - ${item.role}</option>`).join("")}</select>
        </label>
        <label>
          Workspace
          <select id="workspace-select">${workspaces.map((item) => `<option value="${item.id}" ${item.id === workspace.id ? "selected" : ""}>${item.name}</option>`).join("")}</select>
        </label>
        <label>
          Project
          <select id="project-select">${workspaceProjects.map((item) => `<option value="${item.id}" ${item.id === project.id ? "selected" : ""}>${item.name}</option>`).join("")}</select>
        </label>
      </section>

      <section class="grid cards">
        <article class="card">
          <span>Project health</span>
          <strong class="status ${project.health}">${project.health}</strong>
        </article>
        <article class="card">
          <span>Task progress</span>
          <strong>${metrics.completeTasks}/${metrics.projectTasks.length}</strong>
        </article>
        <article class="card">
          <span>Mock monthly estimate</span>
          <strong>$${metrics.spend}</strong>
        </article>
        <article class="card">
          <span>High-risk reviews</span>
          <strong>${metrics.highRisk}</strong>
        </article>
      </section>

      <section class="grid main-grid">
        <article class="panel span-2">
          <p class="eyebrow">Workspace setup</p>
          <h2>${workspace.name}</h2>
          <p>${workspace.region} · ${workspace.complianceMode}</p>
          <div class="intent">
            <span>Agent goal</span>
            <p>${project.agentGoal}</p>
          </div>
        </article>

        <article class="panel">
          <p class="eyebrow">Role permissions</p>
          <h2>${persona.role}</h2>
          <ul>${persona.permissions.map((permission) => `<li>${permission}</li>`).join("")}</ul>
        </article>

        <article class="panel span-2">
          <p class="eyebrow">Task/status management</p>
          <h2>Infrastructure task board</h2>
          <div class="task-list">
            ${metrics.projectTasks.map((task) => renderTask(task, persona.role)).join("")}
          </div>
        </article>

        <article class="panel">
          <p class="eyebrow">Mock integrations</p>
          <h2>Connection health</h2>
          <div class="compact-list">
            ${workspaceIntegrations.map((integration) => `<div><strong>${integration.name}</strong><span>${integration.status} · ${integration.note}</span></div>`).join("")}
          </div>
        </article>

        <article class="panel">
          <p class="eyebrow">Resources</p>
          <h2>Local inventory</h2>
          <div class="compact-list">
            ${metrics.projectResources.map((resource) => `<div><strong>${resource.type}: ${resource.name}</strong><span>${resource.status} · $${resource.monthlyEstimate}/mo estimate</span></div>`).join("")}
          </div>
        </article>

        <article class="panel">
          <p class="eyebrow">Deploy timeline</p>
          <h2>Simulated events</h2>
          <div class="timeline">
            ${projectDeploys.map((event) => `<div><span>${event.at}</span><strong>${event.result}</strong><p>${event.summary} by ${event.actor}</p></div>`).join("") || "<p>No deploy events yet.</p>"}
          </div>
        </article>

        <article class="panel span-2">
          <p class="eyebrow">Logs</p>
          <h2>Local agent output</h2>
          <pre>${projectLogs.map((log) => `[${log.level}] ${log.message}`).join("\n")}</pre>
        </article>
      </section>
    </main>
  `;

  bindEvents();
}

function renderTask(task: InfraTask, role: Role): string {
  const allowed = canManageTask(role, task);
  return `
    <div class="task">
      <div>
        <strong>${task.title}</strong>
        <span>${task.ownerRole} · ${task.risk} risk · ${task.etaMinutes} min ETA</span>
      </div>
      <button data-task="${task.id}" ${allowed ? "" : "disabled"}>${task.status}</button>
    </div>
  `;
}

function bindEvents() {
  document.querySelector<HTMLSelectElement>("#persona-select")?.addEventListener("change", (event) => {
    selectedPersonaId = (event.target as HTMLSelectElement).value;
    render();
  });
  document.querySelector<HTMLSelectElement>("#workspace-select")?.addEventListener("change", (event) => {
    selectedWorkspaceId = (event.target as HTMLSelectElement).value;
    render();
  });
  document.querySelector<HTMLSelectElement>("#project-select")?.addEventListener("change", (event) => {
    selectedProjectId = (event.target as HTMLSelectElement).value;
    render();
  });
  document.querySelectorAll<HTMLButtonElement>("[data-task]").forEach((button) => {
    button.addEventListener("click", () => {
      const taskId = button.dataset.task;
      tasks = tasks.map((task) => (task.id === taskId ? { ...task, status: nextStatus(task.status) } : task));
      render();
    });
  });
}

render();

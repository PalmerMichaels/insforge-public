import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const requiredFiles = ["PLAN.md", "README.md", "package.json", "index.html", "src/main.ts", "src/data.ts", "src/styles.css"];
const forbidden = ["logo", "trademark", "credential", "api key", "secret key"];

function read(relativePath) {
  return readFileSync(join(root, relativePath), "utf8");
}

for (const file of requiredFiles) {
  const content = read(file);
  if (!content.trim()) {
    throw new Error(`${file} is empty`);
  }
}

const readme = read("README.md").toLowerCase();
const plan = read("PLAN.md").toLowerCase();
const data = read("src/data.ts");

for (const phrase of ["clean-room", "unaffiliated", "synthetic", "no real cloud services"]) {
  if (!readme.includes(phrase)) {
    throw new Error(`README.md missing disclaimer phrase: ${phrase}`);
  }
}

if (!plan.includes("do not call real cloud providers")) {
  throw new Error("PLAN.md must state real providers are not called");
}

for (const word of forbidden) {
  if (data.toLowerCase().includes(word)) {
    throw new Error(`Seed data contains forbidden sensitive/branding-adjacent term: ${word}`);
  }
}

const projectCount = (data.match(/id: "proj-/g) ?? []).length;
const taskCount = (data.match(/id: "task-/g) ?? []).length;
const resourceCount = (data.match(/id: "res-/g) ?? []).length;

if (projectCount < 3 || taskCount < 4 || resourceCount < 4) {
  throw new Error("Seed data must include at least 3 projects, 4 tasks, and 4 resources");
}

console.log("Validation passed: clean-room files, disclaimers, and synthetic data are present.");

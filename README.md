# Agent Infrastructure Clean-Room Demo

This repository contains an original TypeScript web app demonstrating a local, agent-native cloud infrastructure platform concept. It includes onboarding, workspace and project setup, role-aware task/status management, synthetic resources, mocked deployment events, local logs, and mock integration health.

## Clean-Room Disclaimer

This is an unaffiliated clean-room implementation built from public high-level descriptions and general observable product concepts. It does not use proprietary source, private data, trademarks, logos, branding, marketing copy, visual design, or assets from any company.

All data is synthetic. The app uses mocked integrations only and performs no real cloud provisioning, no third-party API calls, no credential handling, and no real cloud services. It is a non-regulated local simulation intended for demonstration and validation only.

## Features

- Persona-based onboarding for operator, engineer, and viewer roles.
- Workspace and project selection with synthetic compliance and region context.
- Command-center metrics for project health, task progress, estimated mock spend, and high-risk reviews.
- Role-aware task board where only allowed personas can cycle task status locally.
- Simulated resources, deployment timeline, local agent logs, and integration health.
- Seed data covering workspaces, projects, tasks, resources, deploy events, logs, and integrations.

## Run Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the app:

```bash
npm run build
```

Run validation:

```bash
npm run validate
```

Run the full local check:

```bash
npm test
```

## Scope Limitations

- Cloud and agent infrastructure behavior is simulated in the browser.
- Deployments, logs, resources, policies, and integrations are mocked.
- No credentials are requested, stored, inferred, or transmitted.
- No access controls are bypassed and no external services are called.
- This demo does not claim affiliation with or endorsement by any company.

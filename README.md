# Sandhyarani Guntuku — Defensive Security Portfolio

React + TypeScript portfolio showcasing two connected defensive-security projects: SentinelOps and SigmaForge.

**Live website:** [Portfolio](https://sandhya-rani-portfolio.vercel.app/) · [Résumé PDF](https://sandhya-rani-portfolio.vercel.app/resume.pdf) · [Selected work](https://sandhya-rani-portfolio.vercel.app/#all-projects)

[![Scan to open the portfolio](https://raw.githubusercontent.com/Gutnukusandhyarani/sandhya-rani-portfolio/main/public/portfolio-qr.png)](https://sandhya-rani-portfolio.vercel.app/)


## Professional experience

### LTIMINDTREE — SOC Analyst, Threat Detection & Reporting
**Jan 2025 – Present**

- Triaged an average of 20 security alerts per shift across SIEM workflows, prioritising by severity, affected assets and potential business impact.
- Investigated approximately 15 security incidents monthly across authentication activity, malware alerts and network anomalies using log correlation and contextual evidence.
- Escalated approximately 5 incidents monthly with investigation notes, evidence, timelines and response recommendations.
- Maintained 95% SLA compliance for assigned cases; documented ticket updates and supported shift handovers, IOC review and MITRE ATT&CK mapping.
- Reviewed recurring alerts, log-source issues and potential false positives for escalation to security engineers.
- Coordinated vulnerability remediation tracking, fix validation, access reviews, security questionnaires, vendor assessments and audit evidence; maintained risk registers and Excel/Power BI reports.

### LTIMINDTREE — Graduate Trainee, Technical Support
**Aug 2024 – Dec 2024**

Resolved approximately 93 technical support tickets per day with approximately 97% SLA compliance; escalated approximately 20 complex issues monthly, documented diagnostics and coordinated ServiceNow ticket closure and user updates.

### Amazon — GO-AI Associate
**Oct 2023 – Jan 2024**

Reviewed AI-generated content against Trust & Safety, data-handling and confidentiality guidelines, maintaining accuracy and consistency targets.

## Project dashboards

Open the [SentinelOps hosted dashboard](https://sentinelops-git-vercel-supabase-sandhya-6e9f.vercel.app/) for the unified SentinelOps interface. The local-only development URL is not published as a separate portfolio destination.

- [SentinelOps — hosted endpoint monitoring and SIEM lab](https://sentinelops-git-vercel-supabase-sandhya-6e9f.vercel.app/)
- [SigmaForge — hosted detection-as-code workbench](https://sigma-forge-mu.vercel.app/)

Each dashboard has a distinct scope. SentinelOps displays aggregate hosted endpoint telemetry publicly and requires analyst sign-in for detailed records. SigmaForge displays repository rules and fixture-based regression results; it is not connected to live endpoint telemetry.

## Published project repositories

- [SentinelOps](https://github.com/Gutnukusandhyarani/SentinelOps)
- [SigmaForge](https://github.com/Gutnukusandhyarani/SigmaForge)

## Run the portfolio locally

\`\`\`bash
npm ci
npm run dev
\`\`\`

## Personal details

Edit \`src/data/portfolio.ts\`. The downloadable resume is stored at \`public/resume.pdf\`.

## Project evidence and data boundaries

Read [DASHBOARD-REALTIME-STATUS.md](./DASHBOARD-REALTIME-STATUS.md) before describing project dashboards. The portfolio keeps hosted endpoint telemetry and repository rule fixtures clearly distinguished. Never describe sample or mock records as production alerts, a live SIEM connection or measured AI accuracy.

## Publish

The portfolio is deployed on Vercel from the \`main\` branch. Vercel builds the Vite application using \`npm ci\` and \`npm run build\`, with \`dist\` as the output directory. Public static dashboard assets under \`public/\` are copied into the deployed site.

The GitHub Actions workflow is retained for GitHub Pages publishing where enabled. Do not expose local-only development servers or private endpoint logs to the public internet.
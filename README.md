# Sandhyarani Guntuku — Defensive Security Portfolio

React + TypeScript portfolio showcasing two connected defensive-security projects: SentinelOps and SigmaForge.

**Live website:** [Portfolio](https://sandhya-rani-portfolio.vercel.app/) · [Résumé PDF](https://sandhya-rani-portfolio.vercel.app/resume.pdf) · [Selected work](https://sandhya-rani-portfolio.vercel.app/#all-projects)

[![Scan to open the portfolio](https://raw.githubusercontent.com/Gutnukusandhyarani/sandhya-rani-portfolio/main/public/portfolio-qr.png)](https://sandhya-rani-portfolio.vercel.app/)


## Professional experience

- **LTIMINDTREE — SOC Analyst, Threat Detection & Reporting** | Jan 2025 – Dec 2026. Last working day: 31 Dec 2026. Monitored and investigated security alerts in a 24/7 global environment; performed SIEM triage across network, identity and cloud logs; escalated 500+ high-severity cases; supported incident response, log-source validation, vulnerability remediation coordination, audit evidence and Excel / Power BI risk reporting.
- **LTIMINDTREE — Graduate Trainee, Technical Support** | Aug 2024 – Dec 2024. Handled approximately 93 client cases daily at approximately 97% SLA compliance and escalated approximately 20 complex issues monthly.
- **Amazon — GO-AI Associate** | Oct 2023 – Jan 2024. Reviewed AI-generated content against Trust & Safety, data-handling and confidentiality guidelines.

The résumé’s SOC role ended on 31 December 2026; it is not listed as a current role from 1 January 2027 onward.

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
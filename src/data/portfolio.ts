/** Portfolio facts are maintained against Sandhya's supplied master résumé. */
export const profile = {
  name: 'Sandhya Rani Guntuku',
  first: 'Sandhya',
  initial: 'S',
  headline: 'Cybersecurity & SOC Analyst | Threat Detection & Vulnerability Management',
  summary: 'Cybersecurity and SOC Analyst with nearly 2 years of SOC experience in 24/7 monitoring, SIEM alert triage, log analysis, threat detection and escalation. Experienced in vulnerability remediation, risk reporting, audit evidence and technical support. Skilled in Microsoft Sentinel, Splunk, KQL, MITRE ATT&CK and ServiceNow.',
  email: 'guntukusandhyarani23@gmail.com',
  phone: '+91 93902 18465',
  location: 'Hyderabad, India',
  availability: 'Available 1 January 2027 · Open to relocation and remote · 24/7 rotational shifts',
  timezone: 'Asia/Kolkata',
  links: {
    linkedin: 'https://www.linkedin.com/in/sandhya-rani-g-859b4a22b',
    github: 'https://github.com/Gutnukusandhyarani',
  },
  resume: '/resume.pdf',
};

export type SkillCategory = { id: string; index: string; title: string; blurb: string; skills: string[] };
export const skillCategories: SkillCategory[] = [
  { id:'soc', index:'01', title:'SOC & incident response', blurb:'Alert handling, event correlation, incident prioritization and coordinated response.', skills:['Alert triage','True/false-positive analysis','Incident prioritization','Response coordination','L2/L3 escalation','Runbooks & SOPs','Shift handovers','SLA adherence'] },
  { id:'siem', index:'02', title:'SIEM, log & identity analysis', blurb:'Security event investigation across identity, network and cloud log sources.', skills:['Microsoft Sentinel','Splunk','KQL','SPL','QRadar familiarity','ArcSight familiarity','LogRhythm familiarity','Syslog / WEF','Active Directory','Entra ID','MFA','AWS / Azure / GCP logs'] },
  { id:'threat', index:'03', title:'Threat & network security', blurb:'Threat context, IOC enrichment, network fundamentals and basic malware triage.', skills:['MITRE ATT&CK','IOC enrichment','Threat intelligence','UEBA concepts','TCP/IP','DNS','HTTP / HTTPS','Firewalls','IDS / IPS','Wireshark','PCAP analysis','Basic malware triage'] },
  { id:'vuln', index:'04', title:'Vulnerability management', blurb:'Risk-based vulnerability review, remediation tracking and fix validation.', skills:['CVE','CVSS','EPSS','CWE','OWASP Top 10','Risk prioritization','Advisory review','Tenable','Nmap familiarity','Burp Suite familiarity','Remediation tracking','Fix validation'] },
  { id:'grc', index:'05', title:'GRC & audit support', blurb:'Control evidence, risk assessment support and security assurance activities.', skills:['Risk assessments','Control testing','Security questionnaires','Risk exceptions','Audit evidence','ISO 27001 familiarity','SOC 2 familiarity','NIST CSF','NIST SP 800-53','CIS Controls','GDPR / DPDPA awareness'] },
  { id:'automation', index:'06', title:'Automation & reporting', blurb:'Practical security scripting, rule validation, operational reporting and documentation.', skills:['Python','YAML','Sigma / YARA validation','PowerShell familiarity','ServiceNow','Excel','Power BI dashboards','Technical documentation'] },
];

export type Metric = { value: string; label: string };
export type Project = {
  id: string; index: string; title: string; year: string; kind: string; summary: string;
  stack: string[]; contribution: string[]; features: string[]; metrics: Metric[];
  github?: string; live?: string; dashboardUrl?: string; dashboardPort?: string; dashboardDescription?: string; localDashboard?: string; runCommand?: string; collectorCommand?: string; motif: 'scan' | 'flow' | 'tenants';
};
export const projects: Project[] = [
  {
    id:'sentinelops', index:'01', title:'SentinelOps', year:'2026',
    kind:'Security Monitoring & Log-Health Lab',
    summary:'A Python-based security monitoring lab with rule-based alerts, log-integrity checks, AI-assisted summaries and Software Bill of Materials (SBOM) export.',
    stack:['Python','Rule-based alerts','Log integrity','AI-assisted summaries','SBOM export'],
    contribution:['Built monitoring and rule-based alert workflows for security event review.','Added log-integrity checks and SBOM export to support repeatable security validation.','Documented and tested the project with unit and smoke-test checks.'],
    features:['Python monitoring','Rule-based alerts','Log-integrity checks','AI-assisted summaries','SBOM export'],
    metrics:[{value:'12',label:'Unit tests passed'},{value:'0',label:'Smoke-test ingestion errors'}],
    github:'https://github.com/Gutnukusandhyarani/SentinelOps',
    live:'https://gutnukusandhyarani.github.io/SentinelOps/',
    dashboardUrl:'https://gutnukusandhyarani.github.io/SentinelOps/',
    motif:'scan'
  },
  {
    id:'sigmaforge', index:'02', title:'SigmaForge', year:'2026',
    kind:'Detection-as-Code Workbench',
    summary:'A Python and YAML detection workbench for Sigma and YARA validation, with query generation for Splunk, Microsoft Sentinel KQL and Elastic.',
    stack:['Python','YAML','Sigma','YARA','Splunk','KQL','Elastic'],
    contribution:['Implemented Sigma and YARA rule validation workflows.','Generated SIEM queries for Splunk, Microsoft Sentinel KQL and Elastic.','Validated included rules with regression cases and unit tests.'],
    features:['Python/YAML rule validation','Sigma and YARA checks','Splunk query generation','Microsoft Sentinel KQL generation','Elastic query generation'],
    metrics:[{value:'6',label:'Rules validated'},{value:'8',label:'Regression cases'},{value:'11',label:'Unit tests passed'}],
    github:'https://github.com/Gutnukusandhyarani/SigmaForge',
    live:'https://gutnukusandhyarani.github.io/SigmaForge/',
    dashboardUrl:'https://gutnukusandhyarani.github.io/SigmaForge/',
    motif:'flow'
  }
];

export const experience = [
  { company:'LTIMINDTREE', role:'SOC Analyst – Threat Detection & Reporting', period:'Jan 2025 – Dec 2026', tag:'SOC EXPERIENCE', note:'Last working day: 31 Dec 2026', bullets:[
    'Monitored and investigated security alerts in a 24/7 global environment; escalated 500+ high-severity cases with structured evidence, timelines and containment recommendations.',
    'Performed SIEM triage across network, identity and cloud logs using KQL, IOC analysis and MITRE ATT&CK to differentiate genuine threats from false positives within SLAs.',
    'Supported incident response, remediation coordination and incident documentation; maintained SOPs, runbooks, ServiceNow tickets and shift handovers.',
    'Supported log-source onboarding, timestamp and parser validation, detection-rule and dashboard improvements with engineering teams.',
    'Partnered with infrastructure, application and IT teams on vulnerability remediation tracking, fix validation, access reviews, security questionnaires and audit evidence.',
    'Built Excel and Power BI reports to track incident trends, risk posture, remediation progress and overdue items for technical and leadership stakeholders.'
  ] },
  { company:'LTIMINDTREE', role:'Graduate Trainee – Technical Support', period:'Aug 2024 – Dec 2024', tag:'TECHNICAL SUPPORT', bullets:[
    'Handled approximately 93 client cases daily with approximately 97% SLA compliance.',
    'Escalated approximately 20 complex issues monthly, documented diagnostics and coordinated ServiceNow ticket closure and user updates.'
  ] },
  { company:'AMAZON', role:'GO-AI Associate', period:'Oct 2023 – Jan 2024', tag:'TRUST & SAFETY', bullets:[
    'Reviewed AI-generated content against Trust & Safety, data-handling and confidentiality guidelines, maintaining accuracy and consistency targets.'
  ] },
];

export const certifications = [
  { name:'Google Cybersecurity Certificate', detail:'Oct 2026', status:'Completed' },
  { name:'AI-Powered Cybersecurity Certification', detail:'Frontlines Edutech · Aug 2026', status:'Completed' },
  { name:'Cisco Introduction to Cybersecurity', detail:'Certificate ID: 6c03c32f-98de-496d-b2e6-38fe79d70c2d', status:'Completed' },
  { name:'CompTIA Security+', detail:'', status:'In progress' },
];
export const education = { degree:'B.Tech, Electronics and Communication Engineering', institution:'Gokaraju Ranga Raju Institute of Engineering and Technology', year:'2023', result:'88%' };
export const languages = ['English','Hindi','Telugu'];

export const stats = [
  { value: 12, decimals: 0, suffix: '/12', label: 'SentinelOps unit tests passed' },
  { value: 11, decimals: 0, suffix: '/11', label: 'SigmaForge unit tests passed' },
  { value: 6, decimals: 0, suffix: '/6', label: 'SigmaForge rules validated' },
  { value: 8, decimals: 0, suffix: '/8', label: 'Regression cases validated' },
];
export const workflow = [
  { index:'01', title:'Monitor and triage', detail:'Review alerts and correlate network, identity and cloud events.', tool:'SOC operations' },
  { index:'02', title:'Investigate and escalate', detail:'Validate indicators, map findings to MITRE ATT&CK and preserve evidence.', tool:'Threat detection' },
  { index:'03', title:'Coordinate remediation', detail:'Track vulnerability fixes, validate remediation and maintain incident records.', tool:'Response support' },
  { index:'04', title:'Report and improve', detail:'Use operational reporting and feedback to improve detections and dashboards.', tool:'Risk reporting' },
];
export const focusAreas = [
  { title:'Security operations', detail:'24/7 monitoring, SIEM alert triage, log analysis and incident escalation.' },
  { title:'Vulnerability management', detail:'Risk prioritization, remediation coordination, fix validation and SLA follow-ups.' },
  { title:'GRC and audit support', detail:'Control evidence, security questionnaires, risk assessments and audit support.' },
];
export const navItems = [
  { id:'home', label:'Home' }, { id:'about', label:'About' }, { id:'expertise', label:'Expertise' },
  { id:'projects', label:'Projects' }, { id:'experience', label:'Experience' }, { id:'contact', label:'Contact' },
];
export function projectsUsing(skill:string): string[] {
  const target=skill.toLowerCase();
  return projects.filter(p=>p.stack.some(s=>s.toLowerCase()===target)).map(p=>p.title);
}
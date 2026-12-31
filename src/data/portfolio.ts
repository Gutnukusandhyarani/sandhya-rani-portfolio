/** Portfolio facts are maintained against Sandhya's supplied master résumé. */
export const profile = {
  name: 'Sandhya Rani Guntuku',
  first: 'Sandhya',
  initial: 'S',
  headline: 'Cybersecurity & SOC Analyst | Threat Detection & Vulnerability Management',
  summary: 'Early-career cybersecurity professional with nearly two years in a SOC role and prior enterprise technical support experience. Experience in alert monitoring and triage, security event investigation, incident escalation, vulnerability remediation tracking, risk reporting and audit evidence. Familiar with SIEM workflows, MITRE ATT&CK and security assessment fundamentals.',
  email: 'guntukusandhyarani23@gmail.com',
  phone: '+91 93902 18465',
  location: 'Hyderabad, India',
  availability: 'Available for rotational shifts',
  timezone: 'Asia/Kolkata',
  links: {
    linkedin: 'https://www.linkedin.com/in/sandhya-rani-g-859b4a22b',
    github: 'https://github.com/Gutnukusandhyarani',
  },
  resume: '/resume.pdf',
};

export type SkillCategory = { id: string; index: string; title: string; blurb: string; skills: string[] };
export const skillCategories: SkillCategory[] = [
  { id:'soc', index:'01', title:'SOC & incident response', blurb:'Monitoring, triage, investigation, escalation and SLA-based case handling.', skills:['SIEM monitoring','Alert triage','Log correlation','IOC analysis','Incident prioritisation','Incident escalation','SOPs','Shift handovers','SLA tracking'] },
  { id:'siem', index:'02', title:'SIEM & security tools', blurb:'SIEM workflows and security-tool fundamentals across network, identity and cloud sources.', skills:['Microsoft Sentinel','Splunk','KQL','SPL','ServiceNow','Wazuh fundamentals','ELK fundamentals','QRadar fundamentals','EDR / XDR fundamentals','Network log analysis','Identity log analysis','Cloud log analysis'] },
  { id:'network', index:'03', title:'Network & identity', blurb:'Network security, endpoint context and identity access fundamentals.', skills:['TCP/IP','DNS','HTTP / HTTPS','Firewalls','IDS / IPS','Wireshark','Active Directory','Entra ID','MFA','Linux basics'] },
  { id:'vuln', index:'04', title:'Vulnerability & GRC', blurb:'Vulnerability prioritisation, remediation tracking, assessment coordination and audit evidence.', skills:['CVE','CVSS','CWE','EPSS','OWASP Top 10','Nmap familiarity','Burp Suite familiarity','Tenable familiarity','Remediation tracking','Vendor assessments','Risk registers','Access reviews','Audit evidence','ISO 27001 familiarity','NIST CSF familiarity','SOC 2 familiarity'] },
  { id:'reporting', index:'05', title:'Reporting & security projects', blurb:'Operational reporting, documentation and foundational security automation.', skills:['Excel','Power BI','Technical documentation','Python fundamentals','Bash fundamentals','Python security projects','YAML security projects'] },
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
  { company:'LTIMINDTREE', role:'SOC Analyst - Threat Detection & Reporting', period:'Jan 2025 - Present', tag:'SOC EXPERIENCE', bullets:[
    'Triaged an average of 20 security alerts per shift across SIEM workflows, prioritising by severity, affected assets and potential business impact.',
    'Investigated approximately 15 security incidents per month, reviewing authentication activity, malware alerts and network anomalies using log correlation and contextual evidence.',
    'Escalated approximately 5 incidents per month with investigation notes, supporting evidence, timelines and response recommendations; followed established runbooks and procedures.',
    'Maintained 95% SLA compliance for assigned cases; documented ticket updates and supported shift handovers, IOC review and MITRE ATT&CK mapping.',
    'Supported monitoring coverage by reviewing recurring alerts, log-source issues and potential false positives for escalation to security engineers.',
    'Coordinated vulnerability remediation tracking, fix validation, access reviews, security questionnaires, vendor assessments and audit evidence with technical teams; maintained risk registers and Excel/Power BI reports.'
  ] },
  { company:'LTIMINDTREE', role:'Graduate Trainee - Technical Support', period:'Aug 2024 - Dec 2024', tag:'TECHNICAL SUPPORT', bullets:[
    'Resolved approximately 93 technical support tickets per day with approximately 97% SLA compliance; escalated approximately 20 complex issues monthly, documented diagnostics and coordinated ServiceNow ticket closure and user updates.'
  ] },
  { company:'AMAZON', role:'GO-AI Associate', period:'Oct 2023 - Jan 2024', tag:'TRUST & SAFETY', bullets:[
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
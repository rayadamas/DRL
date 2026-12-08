export type ProofItem = { figure: string; label: string; context: string };

/** Measured results from Diamond's own deals and builds. */
export const proofData: readonly ProofItem[] = [
  {
    figure: "$4.2M",
    label: "Closed-won ACV",
    context:
      "Across 11 deals at Diverse ICT, from discovery through demos and proofs of concept for ServiceNow ITSM and HRSD.",
  },
  {
    figure: "38%",
    label: "Discovery to qualified",
    context:
      "Discovery calls that became qualified opportunities, against a team average near 25%.",
  },
  {
    figure: "45 → 12 min",
    label: "P1 time to escalate",
    context:
      "Reassignments per ticket fell from 2.3 to 1.2, about 1,800 misrouted escalations avoided a year.",
  },
  {
    figure: "10 agents",
    label: "In production",
    context: "Python agents behind one orchestrator at Quincy Labs.",
  },
  {
    figure: "1,000+",
    label: "Prompt-and-completion pairs",
    context:
      "Authored into a 500K-prompt evaluation corpus for Amazon's Project Neo. The 1,000+ is mine, the 500K is the program's.",
  },
];

export const proofIntro = {
  figure: "Measured",
  context: "Numbers from my own deals and builds, not modeled value.",
};

export const proofSummary = {
  figure: "6 industries",
  context: "Retail, healthcare, enterprise IT, automotive, Web3 and applied AI.",
};

export type Skill = {
  label: string;
};

export type SkillGroup = {
  category: string;
  skills: readonly Skill[];
};

/** Skills grouped by CV-aligned competency (not a flat chip cloud). */
export const skillsByCompetency: readonly SkillGroup[] = [
  {
    category: "LLM & Agent Systems",
    skills: [
      { label: "AI Agents" },
      { label: "MCPs" },
      { label: "RAG" },
      { label: "Prompt Engineering" },
      { label: "Automation Workflows" },
      { label: "n8n" },
      { label: "Multi-agent orchestration" },
    ],
  },
  {
    category: "Languages",
    skills: [
      { label: "Python" },
      { label: "TypeScript" },
      { label: "JavaScript" },
      { label: "SQL" },
      { label: "Swift" },
      { label: "Solidity" },
    ],
  },
  {
    category: "Identity & Access",
    skills: [
      { label: "Entra ID" },
      { label: "Conditional Access" },
      { label: "Intune" },
      { label: "SSO" },
      { label: "SAML" },
      { label: "OAuth" },
      { label: "IAM" },
      { label: "PAM" },
      { label: "Okta" },
      { label: "Entitlement review" },
    ],
  },
  {
    category: "Governance & Risk",
    skills: [
      { label: "NIST CSF" },
      { label: "ISO 27001" },
      { label: "SOC 2" },
      { label: "Zero Trust" },
      { label: "Responsible AI" },
      { label: "HIPAA-aware architecture" },
      { label: "WCAG" },
    ],
  },
  {
    category: "Networking & Infrastructure",
    skills: [
      { label: "TCP/IP" },
      { label: "DNS" },
      { label: "DHCP" },
      { label: "VLANs" },
      { label: "Firewalls" },
      { label: "Docker" },
      { label: "Git" },
    ],
  },
  {
    category: "APIs & Integration",
    skills: [
      { label: "REST APIs" },
      { label: "Webhooks" },
      { label: "GraphQL" },
      { label: "Node.js" },
      { label: "Express" },
      { label: "Gmail API" },
    ],
  },
  {
    category: "Data & Evaluation",
    skills: [
      { label: "PostgreSQL" },
      { label: "DynamoDB" },
      { label: "Tableau" },
      { label: "Power BI" },
      { label: "Model evaluation" },
      { label: "Technical Writing" },
    ],
  },
  {
    category: "Platforms",
    skills: [
      { label: "AWS" },
      { label: "AWS Bedrock" },
      { label: "AWS Lambda" },
      { label: "Amazon S3" },
      { label: "API Gateway" },
      { label: "ServiceNow" },
      { label: "Salesforce" },
      { label: "HubSpot" },
    ],
  },
  {
    category: "Development Environment",
    skills: [
      { label: "React" },
      { label: "Next.js" },
      { label: "Tailwind" },
      { label: "Claude Code" },
      { label: "Cursor" },
      { label: "HTML" },
      { label: "CSS" },
    ],
  },
  {
    category: "Business & GTM",
    skills: [
      { label: "LinkedIn Sales Navigator" },
      { label: "Apollo" },
      { label: "Salesloft" },
      { label: "Jira" },
      { label: "Workfront" },
    ],
  },
  {
    category: "Delivery craft & Music",
    skills: [
      { label: "Obsidian PKM" },
      { label: "Notion" },
      { label: "Figma" },
      { label: "Audio Engineering" },
      { label: "Serato DJ Pro" },
      { label: "Adobe Audition" },
      { label: "rekordbox" },
      { label: "FL Studio" },
      { label: "Pro Tools" },
    ],
  },
] as const;

export type RaciRow = {
  domain: string;
  r: string;
  a: string;
  c: string;
  i: string;
};

/** How Diamond engages: practice domains × RACI. */
export const raciData: readonly RaciRow[] = [
  {
    domain: "Pre-sales / Sales engineering",
    r: "Owns discovery & scoped requirements",
    a: "Owns technical recommendation quality",
    c: "SE / client IT stakeholders",
    i: "Account leadership",
  },
  {
    domain: "Identity & Access governance",
    r: "Surfaces access sprawl, SoD conflicts, and CA policy drift",
    a: "Owns findings to remediation framing",
    c: "Client IAM / security",
    i: "Audit / compliance owners",
  },
  {
    domain: "Applied AI / Agents",
    r: "Builds agent / RAG / evaluation systems",
    a: "Owns production reliability bar",
    c: "Co-founders / build partners",
    i: "Investors / leadership",
  },
  {
    domain: "GTM Automation",
    r: "Owns outreach orchestrator & routing",
    a: "Owns send integrity / logging",
    c: "Marketing / ops partners",
    i: "Pipeline stakeholders",
  },
] as const;

export const contactTopics = [
  "Pre-sales or sales engineering",
  "Identity and access discovery",
  "Applied AI, agents or RAG",
  "Partnership or collaboration",
  "Something else",
] as const;

export const CALENDLY_URL = "https://calendly.com/diamondray/30min";

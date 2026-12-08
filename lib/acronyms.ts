/** Expansions for acronyms that appear in chips, titles and copy. */
export const ACRONYMS: Record<string, string> = {
  ACV: "Annual Contract Value",
  AI: "Artificial Intelligence",
  API: "Application Programming Interface",
  AWS: "Amazon Web Services",
  BI: "Business Intelligence",
  CA: "Conditional Access",
  CISO: "Chief Information Security Officer",
  CRM: "Customer Relationship Management",
  CSF: "Cybersecurity Framework",
  CSS: "Cascading Style Sheets",
  DeFi: "Decentralized Finance",
  DHCP: "Dynamic Host Configuration Protocol",
  DNS: "Domain Name System",
  GPU: "Graphics Processing Unit",
  GTM: "Go-To-Market",
  HIPAA: "Health Insurance Portability and Accountability Act",
  HRSD: "HR Service Delivery",
  HTML: "HyperText Markup Language",
  IAM: "Identity and Access Management",
  IP: "Internet Protocol",
  ISO: "International Organization for Standardization",
  IT: "Information Technology",
  ITSM: "IT Service Management",
  KPI: "Key Performance Indicator",
  LLM: "Large Language Model",
  MCP: "Model Context Protocol",
  ML: "Machine Learning",
  MOOC: "Massive Open Online Course",
  MSP: "Managed Service Provider",
  MVP: "Minimum Viable Product",
  NFT: "Non-Fungible Token",
  NIST: "National Institute of Standards and Technology",
  NLP: "Natural Language Processing",
  OAuth: "Open Authorization",
  P1: "Priority 1, the most severe incident level",
  PAM: "Privileged Access Management",
  PKM: "Personal Knowledge Management",
  QA: "Quality Assurance",
  RACI: "Responsible, Accountable, Consulted, Informed",
  RAG: "Retrieval-Augmented Generation",
  REST: "Representational State Transfer",
  S3: "Simple Storage Service",
  SaaS: "Software as a Service",
  SAML: "Security Assertion Markup Language",
  SDK: "Software Development Kit",
  SE: "Sales Engineering",
  SOC: "System and Organization Controls",
  SoD: "Separation of Duties",
  SQL: "Structured Query Language",
  SSO: "Single Sign-On",
  TCP: "Transmission Control Protocol",
  VLAN: "Virtual Local Area Network",
  WCAG: "Web Content Accessibility Guidelines",
};

/** The acronym a word stands for, allowing a plural "s" (e.g. "APIs"). */
const lookup = (word: string) =>
  word in ACRONYMS
    ? word
    : word.endsWith("s") && word.slice(0, -1) in ACRONYMS
      ? word.slice(0, -1)
      : undefined;

/** Tooltip text listing expansions for any known acronyms in a string, or undefined. */
export function acronymTooltip(text: string): string | undefined {
  const found = Array.from(
    new Set(
      text
        .split(/[^A-Za-z0-9]+/)
        .map(lookup)
        .filter((word): word is string => word !== undefined),
    ),
  );
  if (found.length === 0) return undefined;
  return found.map((word) => `${word}: ${ACRONYMS[word]}`).join(" · ");
}

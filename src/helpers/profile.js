export const PROFILE = {
  name: "Muhammad Rizky Gaez",
  role: "Software Developer & Odoo Specialist",
  location: "Jakarta, Indonesia",
  email: "rizkygaez@gmail.com",
  linkedin: "https://id.linkedin.com/in/muhammad-rizky-gaez-743022166",
  github: "https://github.com/Sherdderz",
  cv: `${process.env.PUBLIC_URL}/CV-Muhammad-Rizky-Gaez.pdf`,
  instagram: "https://www.instagram.com/rizkygaez/",
  facebook: "https://www.facebook.com/gaezrizky/",
  // Drop-in hero/portrait image (import from ../assets/ and assign here).
  heroImage: null,
  objective:
    "Results-driven Software Developer and Odoo Specialist with a strong foundation in Informatics Engineering. I build full-cycle ERP systems (Odoo 12 - 20), integrate Odoo with SAP and legacy platforms, ship Flutter mobile & Web PWA apps, and run practical local AI and self-hosted VPS tooling.",
};

export const STATS = [
  { value: "3+", label: "Years building ERP systems" },
  { value: "6", label: "Odoo versions shipped (12 - 20)" },
  { value: "4", label: "Companies delivered for" },
  { value: "3.56", label: "GPA / 4.00, Informatics Engineering" },
];

export const ODOO_VERSIONS = [
  { version: "Odoo 12", edition: "Community", company: "PT. Hashmicro Solusi Indonesia" },
  { version: "Odoo 14", edition: "Community", company: "PT. Matrica Consulting Service" },
  {
    version: "Odoo 16",
    edition: "Community & Enterprise",
    company: "PT. Agro Boga Utama - WMS",
  },
  { version: "Odoo 18", edition: "HRIS", company: "PT. Agro Boga Utama - HRIS" },
  {
    version: "Odoo 18",
    edition: "Community",
    company: "PT. Central Proteina Prima - Internal & OS Management",
  },
  {
    version: "Odoo 19",
    edition: "Odoo.sh",
    company: "PT. Central Proteina Prima - WMS",
  },
  {
    version: "Odoo 20",
    edition: "HRIS + Flutter Mobile & PWA ESS",
    company: "Full-Stack ERP Platform",
  },
];

export const SKILL_GROUPS = [
  {
    title: "ERP & Odoo",
    body:
      "Full-cycle Odoo development across versions 12 through 20, on Community, Enterprise, and Odoo.sh. Custom modules, ORM modelling, workflow automation, access rights, QWeb reporting, and upgrade-aware code.",
    items: ["Odoo 12 - 20", "Odoo ORM", "XML / QWeb", "Custom Modules", "Odoo.sh"],
  },
  {
    title: "Backend & Data",
    body:
      "Python as the daily driver, backed by relational databases. Comfortable writing the data model, the business rules, and the reports that sit on top of them.",
    items: ["Python", "PostgreSQL", "SQL Server", "Golang", "REST API"],
  },
  {
    title: "System Integration",
    body:
      "Connecting Odoo to what a company already runs: SAP for finance and maintenance, and a legacy Delphi system over SQL Server for production and payroll data.",
    items: ["SAP Integration", "Legacy Delphi / SQL Server", "Data Synchronization"],
  },
  {
    title: "Mobile, PWA & Web",
    body:
      "Cross-platform Flutter mobile apps, Web PWA Employee Self-Service portals, ReactJS single-page apps, and custom Chrome extensions.",
    items: ["Flutter", "Dart", "Web PWA", "ReactJS", "Chrome Extensions"],
  },
  {
    title: "AI, Automation & VPS",
    body:
      "Privacy-first local LLM inference using abliterated models on Ollama, Linux VPS deployment and maintenance assisted by Hermes AI, and Reverse Engineering Analysis (REA) for browser automation.",
    items: [
      "Ollama",
      "Abliterated Models",
      "Hermes AI",
      "Linux VPS",
      "Reverse Engineering (REA)",
      "Browser Automation",
    ],
  },
  {
    title: "Business Domains & Delivery",
    body:
      "The processes and discipline behind the code: warehouse operations, HR and payroll including PPh 21, receivables, plant maintenance, staging-first delivery, and daily English.",
    items: ["WMS", "HRIS & Payroll", "PPh 21", "Accounting", "Git", "English"],
  },
];

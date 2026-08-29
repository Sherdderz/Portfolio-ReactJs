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
  objective:
    "Results-driven Software Developer and Odoo Specialist with a strong foundation in Informatics Engineering. I build full-cycle ERP systems, integrate Odoo with SAP and legacy platforms, and automate the workflows that finance, HR, and warehouse teams run on every day.",
};

export const STATS = [
  { value: "3+", label: "Years building ERP systems" },
  { value: "5", label: "Odoo versions shipped (12 - 19)" },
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
];

export const SKILL_GROUPS = [
  {
    title: "ERP & Odoo",
    body:
      "Full-cycle Odoo development across versions 12 through 19, on Community, Enterprise, and Odoo.sh. Custom modules, ORM modelling, workflow automation, access rights, QWeb reporting, and upgrade-aware code.",
    items: ["Odoo 12 - 19", "Odoo ORM", "XML / QWeb", "Custom Modules", "Odoo.sh"],
  },
  {
    title: "Backend Engineering",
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
    title: "Mobile & Frontend",
    body:
      "Cross-platform mobile apps in Flutter, including offline-first attendance, plus frontend work in ReactJS and Odoo's own web layer.",
    items: ["Flutter", "Dart", "ReactJS", "JavaScript", "HTML / CSS"],
  },
  {
    title: "Business Domains",
    body:
      "The processes behind the code: warehouse operations, HR and payroll including PPh 21, receivables, and plant maintenance.",
    items: ["WMS", "HRIS & Payroll", "PPh 21", "Accounting", "Maintenance"],
  },
  {
    title: "Ways of Working",
    body:
      "Requirement gathering with users, staging-first deployment, and clear documentation. English used daily for reading specs and international communication.",
    items: ["Git", "Requirement Analysis", "Documentation", "English"],
  },
];

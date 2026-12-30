import script from "../assets/script.png";
import api from "../assets/api.png";
import game from "../assets/game.png";
import credit from "../assets/credit.png";
import yarts1 from "../assets/yarts/yarts1.png";
import helmify3 from "../assets/helmify/helmify3.png";

// Kategori dipakai untuk filter di halaman Projects.
export const CATEGORIES = [
  "All",
  "Odoo / ERP",
  "AI & Automation",
  "Web",
  "Mobile",
  "Other",
];

// Setiap project mendukung field opsional:
// - image: banner/thumbnail utama (import dari ../assets/..., atau null)
// - gallery: array [{ src, alt, caption }] untuk gambar tambahan di body detail
// - liveUrl: URL aplikasi live jika tersedia
export const ProjectList = [
  {
    id: "hris-ess-odoo20",
    name: "HRIS & ESS Platform (Flutter Mobile, Web PWA & Odoo 20)",
    category: "Odoo / ERP",
    image: null,
    gallery: [],
    company: "Full-Stack ERP Platform",
    period: "2026",
    odoo: "Odoo 20",
    featured: true,
    skills: ["Odoo 20", "Flutter", "Web PWA", "Python", "REST API"],
    summary:
      "End-to-end HRIS and Employee Self-Service platform combining a Flutter mobile app and Web PWA frontend with an Odoo 20 backend and web portal.",
    highlights: [
      "Architected the Employee Self-Service (ESS) experience on both Flutter mobile and installable Web PWA from a unified codebase.",
      "Built the HRIS backend and administrative web portal on Odoo 20, covering employee profiles, attendance, leave, and approvals.",
      "Designed REST API integration between Flutter/PWA clients and Odoo 20 for reliable self-service workflows across devices.",
      "Structured the frontend and backend for fast deployment and consistent UX across mobile phones and desktop browsers.",
    ],
  },
  {
    id: "pdf-editor",
    name: "PDFReeditor — PDF Editor",
    category: "Web",
    image: null,
    gallery: [],
    liveUrl: "http://43.134.78.69:8000/",
    company: "Self-Hosted Web App",
    period: "2024 - Present",
    odoo: "Odoo 16 & 18 + Standalone Web",
    featured: true,
    skills: ["Python", "PDF Processing", "JavaScript", "QWeb", "Self-Hosted VPS"],
    summary:
      "PDF editing suite evolved from an in-app Odoo document tool into the deployed PDFReeditor web app, enabling direct browser-based edits without external PDF software.",
    highlights: [
      "Expanded and deployed PDFReeditor as a live self-hosted web application accessible directly from the browser.",
      "Handled page-level operations including merging, reordering, and removing pages from existing PDF documents.",
      "Supported adding text and stamp-style annotations onto generated documents and reports before distribution.",
      "Retained Odoo attachment integration so edited PDFs stay linked inside business records with a clean document trail.",
    ],
  },
  {
    id: "debt-management",
    name: "Debt Book & Debt Management",
    category: "Web",
    image: null,
    gallery: [],
    liveUrl: "http://43.134.78.69:4173/debt-management/",
    company: "Self-Hosted Web App",
    period: "2024 - Present",
    odoo: "Odoo 16 & 18 + Standalone Web",
    featured: true,
    skills: ["Debt Book", "Odoo ORM", "PostgreSQL", "QWeb / XLSX", "Self-Hosted VPS"],
    summary:
      "Live Debt Book and Debt Management platform for tracking debtors, partial payments, running balances, and finance-ready statements—shipped both as a standalone web app and an Odoo module.",
    highlights: [
      "Implemented and deployed the live Debt Book / Debt Management web application for real-time receivables tracking.",
      "Modeled debtors, debt entries, and payment schedules with running balances that recalculate automatically on every payment.",
      "Tracked partial payments per debtor so outstanding balances and aging stay accurate without manual spreadsheets.",
      "Generated automated PDF statements via QWeb templates and XLSX exports for finance reconciliation.",
    ],
  },
  {
    id: "wms-sap-integration",
    name: "Warehouse Management System & SAP Integration",
    category: "Odoo / ERP",
    image: null,
    gallery: [],
    company: "PT. Central Proteina Prima Tbk",
    period: "Oct 2025 - Present",
    odoo: "Odoo 19 (Odoo.sh)",
    featured: true,
    skills: ["Python", "Odoo ORM", "PostgreSQL", "SAP Integration", "XML / QWeb"],
    summary:
      "End-to-end Warehouse Management System on Odoo 19 (Odoo.sh) that stays in lockstep with SAP, so stock movements recorded on the floor and financial records in SAP never drift apart.",
    highlights: [
      "Designed a two-way synchronization layer between Odoo and SAP to keep master data and stock transactions consistent across both systems.",
      "Customized the Odoo Inventory barcode components to support specialized Unit of Measure logic, enabling accurate tracking at bag and pallet level.",
      "Built validation and error-handling routines so failed synchronizations are surfaced early instead of silently corrupting inventory data.",
      "Delivered on Odoo.sh with a staging-first workflow, keeping production deployments predictable.",
    ],
  },
  {
    id: "local-ai-ollama-abliterated",
    name: "Local AI Inference with Abliterated Models (Ollama)",
    category: "AI & Automation",
    image: null,
    gallery: [],
    company: "Self-Hosted AI Lab",
    period: "2026",
    featured: true,
    skills: ["Ollama", "Abliterated Models", "Local LLM", "Modelfile", "Quantization"],
    summary:
      "Privacy-first local AI environment running abliterated open-weight language models via Ollama, tuned for offline research, coding assistance, and unrestricted technical workflows.",
    highlights: [
      "Set up and maintained local LLM serving with Ollama so prompts, code, and documents stay fully on local hardware.",
      "Evaluated and ran abliterated open-weight models using custom Modelfile parameters and system prompts.",
      "Balanced quantization levels, context windows, and memory footprints for responsive local inference.",
      "Integrated the local Ollama endpoint into daily development and technical exploration workflows.",
    ],
  },
  {
    id: "vps-ops-hermes-ai",
    name: "VPS Deployment & Operations with Hermes AI",
    category: "AI & Automation",
    image: null,
    gallery: [],
    company: "Self-Hosted Infrastructure",
    period: "2026",
    featured: true,
    skills: ["Hermes AI", "Linux VPS", "Deployment", "Monitoring", "Troubleshooting"],
    summary:
      "End-to-end Linux VPS provisioning, application hosting, and ongoing maintenance assisted by Hermes AI—keeping self-hosted tools like PDFReeditor and Debt Book online.",
    highlights: [
      "Managed Linux VPS services, reverse ports, and runtime environments hosting live web apps including PDFReeditor and Debt Book.",
      "Used Hermes AI to assist with operational runbooks, shell diagnostics, log inspection, and maintenance checks.",
      "Standardized service restart, backup verification, and troubleshooting steps to reduce manual downtime.",
      "Documented server layouts and service ports so self-hosted projects stay maintainable over time.",
    ],
  },
  {
    id: "rea-flash-automation",
    name: "Flash Game Reverse Engineering & Chrome Extension Helper",
    category: "AI & Automation",
    image: null,
    gallery: [],
    company: "Reverse Engineering & Tooling",
    period: "2026",
    skills: ["Reverse Engineering (REA)", "Chrome Extension", "JavaScript", "Flash", "Automation"],
    summary:
      "Applied Reverse Engineering Analysis (REA) to investigate a browser-based Flash game's runtime behavior, then delivered automation scripts and a Chrome Extension helper.",
    highlights: [
      "Used Reverse Engineering Analysis (REA) techniques to inspect game mechanics, runtime state, and repetitive interaction flows.",
      "Developed custom automation scripts that streamline repetitive in-game actions accurately.",
      "Packaged the workflow into a Chrome Extension helper with clean controls for browser-side execution.",
      "Structured the extension and scripts for easy iteration as game behavior or browser state changes.",
    ],
  },
  {
    id: "outsourcing-payroll-erp",
    name: "Outsourcing & Payroll ERP Module",
    category: "Odoo / ERP",
    image: null,
    gallery: [],
    company: "PT. Central Proteina Prima Tbk",
    period: "Oct 2025 - Present",
    odoo: "Odoo 18 Community",
    skills: ["Python", "Odoo ORM", "SQL Server", "Payroll", "PPh 21"],
    summary:
      "An integrated Outsourcing and Production module that bridges Odoo with a legacy Delphi system over SQL Server, then extends Odoo payroll to handle the full Indonesian payroll cycle.",
    highlights: [
      "Connected Odoo to a legacy Delphi application through SQL Server so production output feeds payroll without manual re-entry.",
      "Automated payslip generation for outsourced workers, including allowance and deduction rules.",
      "Implemented complex PPh 21 tax calculation logic aligned with Indonesian regulations.",
      "Automated accounting journal validation so payroll postings reconcile against production costs.",
    ],
  },
  {
    id: "tagging-plan-maintenance",
    name: "Tagging & Plan Maintenance System",
    category: "Odoo / ERP",
    image: null,
    gallery: [],
    company: "PT. Central Proteina Prima Tbk",
    period: "Oct 2025 - Present",
    odoo: "Odoo 18 Community",
    skills: ["Python", "Odoo ORM", "SAP Integration", "Maintenance"],
    summary:
      "Equipment tagging and work-order management built on Odoo Maintenance, synchronized with SAP so maintenance plans and asset status match on both platforms.",
    highlights: [
      "Modeled equipment tagging and work-order workflows, then validated them against SAP maintenance records.",
      "Developed custom plain-text chatter notifications so technicians and planners get real-time status updates inside Odoo.",
      "Added data-integrity checks that block work orders from progressing when the SAP counterpart is out of sync.",
    ],
  },
  {
    id: "pod-signature",
    name: "Proof of Delivery (PoD) Signature System",
    category: "Odoo / ERP",
    image: null,
    gallery: [],
    company: "PT. Agro Boga Utama",
    period: "2024 - 2025",
    odoo: "Odoo 16 Community & Enterprise",
    skills: ["Python", "XML / QWeb", "JavaScript", "Odoo Inventory"],
    summary:
      "A specialized Proof of Delivery signing system in Odoo with an on-screen digital signature pad, so drivers can capture customer confirmation at the point of delivery.",
    highlights: [
      "Implemented a digital signature pad captured directly on the delivery record.",
      "Built custom XML/QWeb templates that render the signed PoD document ready for printing or sending.",
      "Linked signed proofs back to delivery orders so the audit trail from shipment to confirmation stays intact.",
    ],
  },
  {
    id: "wms-erp-abu",
    name: "Warehouse Management System ERP",
    category: "Odoo / ERP",
    image: null,
    gallery: [],
    company: "PT. Agro Boga Utama",
    period: "Mar 2024 - Oct 2025",
    odoo: "Odoo 16 Community & Enterprise",
    skills: ["Python", "Odoo ORM", "PostgreSQL", "XML / QWeb"],
    summary:
      "Full WMS implementation covering product onboarding through to receivables, giving warehouse and finance teams a single source of truth.",
    highlights: [
      "Product onboarding flow that standardizes how new items enter the system.",
      "Warehouse operations dashboard for day-to-day monitoring.",
      "Account Receivable activity tracking tied to delivery data.",
      "Customer data update and legal document management.",
    ],
  },
  {
    id: "hris-erp-abu",
    name: "Human Resources Management System ERP",
    category: "Odoo / ERP",
    image: null,
    gallery: [],
    company: "PT. Agro Boga Utama",
    period: "Mar 2024 - Oct 2025",
    odoo: "Odoo 18",
    skills: ["Python", "Odoo ORM", "HR Workflow", "XML / QWeb"],
    summary:
      "HRIS implementation on Odoo 18 focused on attendance accuracy and employee self-service, backing the Flutter mobile app used in the field.",
    highlights: [
      "Attendance and attendance correction workflows with approval routing.",
      "Attendance request handling for exceptions such as forgotten check-ins.",
      "Medical claim submission and approval process.",
      "Backend endpoints consumed by the Flutter mobile attendance app.",
    ],
  },
  {
    id: "mobile-attendance-flutter",
    name: "Mobile Attendance App",
    category: "Mobile",
    image: null,
    gallery: [],
    company: "PT. Agro Boga Utama",
    period: "Mar 2024 - Oct 2025",
    odoo: "Odoo 18 backend",
    skills: ["Flutter", "Dart", "REST API", "Offline Sync", "Odoo Backend"],
    summary:
      "Cross-platform mobile attendance app with offline check-in, so employees at low-connectivity sites can still record attendance reliably and sync once they are back online.",
    highlights: [
      "Offline check-in with queued synchronization back to the Odoo ERP.",
      "Full app surface: login, home, features, profile, workspace, and multi-language support.",
      "Shift schedule, attendance, attendance correction, and attendance request screens.",
      "Account security flows: forgot password, reset PIN, and change PIN.",
      "Medical claim submission directly from the phone.",
    ],
  },
  {
    id: "hrms-true-finance",
    name: "HRMS ERP Implementation - True Finance",
    category: "Odoo / ERP",
    image: null,
    gallery: [],
    company: "PT. Matrica Consulting Service",
    period: "Aug 2023 - Mar 2024",
    odoo: "Odoo 14 Community",
    skills: ["Python", "Odoo ORM", "Payroll", "XML / QWeb"],
    summary:
      "End-to-end HRMS rollout for True Finance on Odoo 14, covering the employee lifecycle from recruitment through resignation.",
    highlights: [
      "Employee master data, attendance, time off, and overtime.",
      "Travel and expense claim workflows.",
      "Recruitment and resignation processes.",
      "Payroll, medical claim, and employee loan modules.",
    ],
  },
  {
    id: "portfolio-reactjs",
    name: "Interactive Portfolio Website",
    category: "Web",
    image: null,
    gallery: [],
    company: "Personal Project",
    period: "2023 - Present",
    skills: ["ReactJS", "React Router", "CSS", "Responsive Design"],
    summary:
      "This site. A responsive single-page application built with ReactJS to showcase professional work, with a focus on clean UI and straightforward navigation.",
    highlights: [
      "Single-page application with client-side routing.",
      "Responsive layout that adapts from mobile to desktop.",
      "Light and dark theme with the preference remembered between visits.",
      "Filterable project catalogue with detail pages.",
    ],
  },
  {
    id: "helmify",
    name: "Helmify E-Commerce Website",
    category: "Web",
    image: helmify3,
    gallery: [],
    company: "College Project",
    period: "2022",
    skills: ["HTML", "CSS", "JavaScript", "PHP"],
    summary:
      "A simple e-commerce website for helmet products, built from scratch with HTML, CSS, JavaScript, and PHP.",
    highlights: [
      "Product catalogue with cart and checkout flow.",
      "PHP backend handling product and order data.",
    ],
  },
  {
    id: "yarts",
    name: "Yarts Image Sharing Website",
    category: "Web",
    image: yarts1,
    gallery: [],
    company: "College Project",
    period: "2022",
    skills: ["HTML", "CSS", "JavaScript", "PHP"],
    summary:
      "An image sharing website with full create, read, update, and delete capability for user-uploaded pictures.",
    highlights: [
      "Complete CRUD flow for image posts.",
      "File upload handling on the PHP backend.",
    ],
  },
  {
    id: "golang-crud-api",
    name: "Simple CRUD API Using Golang",
    category: "Other",
    image: api,
    gallery: [],
    company: "Personal Project",
    period: "2023",
    skills: ["Golang", "REST API", "Postman"],
    summary:
      "A REST API built in Go to practice CRUD operations, tested end to end with Postman.",
    highlights: [
      "CRUD endpoints over a resource with name, price, and description fields.",
      "Verified through a Postman collection covering every endpoint.",
    ],
  },
  {
    id: "credit-calculation-app",
    name: "Simple Credit Calculation App",
    category: "Mobile",
    image: credit,
    gallery: [],
    company: "College Project",
    period: "2022",
    skills: ["Java", "React Native", "Android Studio"],
    summary:
      "A mobile app that calculates monthly vehicle credit instalments from price, down payment, and tenor.",
    highlights: [
      "Instalment calculation with adjustable tenor and interest.",
      "Built for Android with a straightforward input-to-result flow.",
    ],
  },
  {
    id: "endless-runner-unity",
    name: "Endless Runner Unity 3D",
    category: "Other",
    image: game,
    gallery: [],
    company: "College Project",
    period: "2022",
    skills: ["C#", "Unity 3D"],
    summary:
      "A 3D endless runner game with three playable levels, built in Unity with gameplay logic written in C#.",
    highlights: [
      "Three playable levels with increasing difficulty.",
      "Player movement, obstacle spawning, and scoring implemented in C#.",
    ],
  },
  {
    id: "lua-forensics-script",
    name: "Live Forensics Research Script",
    category: "Other",
    image: script,
    gallery: [],
    company: "Final Project - Perbanas Institute",
    period: "2023",
    skills: ["LUA", "Live Forensics", "Android"],
    summary:
      "Supporting artefact for the final thesis on investigating illegal program usage in the game Naruto x Boruto Ninja Voltage using the live forensics investigation method.",
    highlights: [
      "Script written to reproduce the illegal modification behaviour under study.",
      "Used as the controlled sample for live forensics analysis in the research.",
    ],
  },
];

export const getProjectById = (id) =>
  ProjectList.find((project) => project.id === id) ||
  (/^\d+$/.test(String(id)) ? ProjectList[Number(id)] : undefined);

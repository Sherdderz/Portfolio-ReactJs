import script from "../assets/script.png";
import api from "../assets/api.png";
import game from "../assets/game.png";
import credit from "../assets/credit.png";
import yarts1 from "../assets/yarts/yarts1.png";
import helmify3 from "../assets/helmify/helmify3.png";

// Kategori dipakai untuk filter di halaman Projects.
export const CATEGORIES = ["All", "Odoo / ERP", "Mobile", "Web", "Other"];

export const ProjectList = [
  {
    id: "wms-sap-integration",
    name: "Warehouse Management System & SAP Integration",
    category: "Odoo / ERP",
    image: null,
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
    id: "outsourcing-payroll-erp",
    name: "Outsourcing & Payroll ERP Module",
    category: "Odoo / ERP",
    image: null,
    company: "PT. Central Proteina Prima Tbk",
    period: "Oct 2025 - Present",
    odoo: "Odoo 18 Community",
    featured: true,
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
    id: "debt-management",
    name: "Debt Management Module",
    category: "Odoo / ERP",
    image: null,
    company: "Custom Odoo Module",
    period: "2024 - 2025",
    odoo: "Odoo 16 & 18 Community",
    featured: true,
    skills: ["Python", "Odoo ORM", "PostgreSQL", "QWeb Report", "XLSX Report"],
    summary:
      "A comprehensive custom Debt Management module that tracks how much each debtor owes, how much has been settled, and what is still outstanding, with reporting finance can hand over without touching a spreadsheet.",
    highlights: [
      "Modeled debtors, debt entries, and payment schedules with running balances that recalculate automatically on every payment.",
      "Tracked payment progress per debtor, including partial payments, so aging stays accurate.",
      "Generated automated PDF reports via QWeb templates for statements and payment histories.",
      "Generated XLSX exports for finance reconciliation and further analysis.",
      "Added filters, grouping, and dashboard-style views so outstanding debt can be reviewed at a glance.",
    ],
  },
  {
    id: "pdf-editor",
    name: "PDF Editor",
    category: "Odoo / ERP",
    image: null,
    company: "Custom Odoo Module",
    period: "2024 - 2025",
    odoo: "Odoo 16 & 18 Community",
    featured: true,
    skills: ["Python", "Odoo ORM", "PDF Processing", "JavaScript", "QWeb"],
    summary:
      "An in-app PDF editing tool that lets users work on generated documents directly inside Odoo, removing the round trip through external PDF software.",
    highlights: [
      "Built a document editing flow on top of Odoo attachments so PDFs can be modified without leaving the ERP.",
      "Handled page-level operations such as merging, reordering, and removing pages from existing documents.",
      "Supported adding text and stamp-style annotations onto generated reports before they are sent out.",
      "Stored every edited output back into the attachments of the record, keeping a clean document trail.",
    ],
  },
  {
    id: "pod-signature",
    name: "Proof of Delivery (PoD) Signature System",
    category: "Odoo / ERP",
    image: null,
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
    company: "PT. Agro Boga Utama",
    period: "Mar 2024 - Oct 2025",
    odoo: "Odoo 18 backend",
    featured: true,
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

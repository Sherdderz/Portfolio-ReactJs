import React from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { SchoolIcon, WorkIcon, CodeIcon } from "../components/Icons";
import "../styles/Experience.css";

const workIcon = {
  background: "linear-gradient(135deg, #4f46e5, #0ea5e9)",
  color: "#fff",
  boxShadow: "0 0 0 4px var(--bg), 0 8px 24px rgba(16, 24, 40, 0.18)",
};

const schoolIcon = {
  background: "linear-gradient(135deg, #0ea5e9, #22d3ee)",
  color: "#fff",
  boxShadow: "0 0 0 4px var(--bg), 0 8px 24px rgba(16, 24, 40, 0.18)",
};

const sideIcon = {
  background: "var(--bg-elevated)",
  color: "var(--accent)",
  boxShadow: "0 0 0 4px var(--bg), 0 8px 24px rgba(16, 24, 40, 0.12)",
};

const TIMELINE = [
  {
    type: "work",
    date: "October 2025 - Present",
    title: "Odoo Developer",
    company: "PT. Central Proteina Prima Tbk",
    location: "Jakarta, Indonesia",
    versions: ["Odoo 18 Community - Internal & OS Management", "Odoo 19 Odoo.sh - WMS"],
    points: [
      "Engineered a Warehouse Management System by integrating Odoo with SAP, orchestrating the synchronization so data flows accurately between both systems.",
      "Customized Odoo Inventory barcode components to support specialized Unit of Measure logic for accurate bag and pallet tracking.",
      "Designed an integrated Outsourcing and Production system connecting Odoo to a legacy Delphi application via SQL Server.",
      "Extended Odoo payroll to automate payslip generation, accounting journal validation, and complex PPh 21 tax calculation.",
      "Built a Tagging and Work Order Management system with SAP integration, plus custom plain-text chatter notifications for real-time tracking.",
    ],
  },
  {
    type: "work",
    date: "March 2024 - October 2025",
    title: "Odoo Developer",
    company: "PT. Agro Boga Utama",
    location: "Jakarta, Indonesia",
    versions: ["Odoo 16 Community & Enterprise - WMS", "Odoo 18 - HRIS"],
    points: [
      "Implemented the Warehouse Management System ERP: product onboarding, warehouse operations dashboard, account receivable activity, and customer data & legal document management.",
      "Implemented the Human Resources Management System ERP: attendance, attendance correction, attendance request, and medical claim.",
      "Built the companion mobile app in Flutter: login, home, features, profile, language switching, workspace, shift schedule, forgot password, reset and change PIN, attendance, attendance correction, attendance request, and medical claim.",
    ],
  },
  {
    type: "work",
    date: "August 2023 - March 2024",
    title: "Odoo Developer",
    company: "PT. Matrica Consulting Service",
    location: "Jakarta, Indonesia",
    versions: ["Odoo 14 Community"],
    points: [
      "Implemented a full Human Resources Management System ERP for True Finance.",
      "Delivered employee, attendance, time off, overtime, travel, and expense modules.",
      "Delivered recruitment, resignation, payroll, medical claim, and employee loan modules.",
    ],
  },
  {
    type: "work",
    date: "August 2022 - December 2022",
    title: "Software Programmer (Internship)",
    company: "PT. Hashmicro Solusi Indonesia",
    location: "Jakarta, Indonesia",
    versions: ["Odoo 12 Community"],
    points: [
      "Created new features such as action buttons and error validations as requested by users.",
      "Reworked invoice fields to be editable according to business requirements.",
      "Investigated and fixed bugs across existing modules.",
    ],
  },
  {
    type: "school",
    date: "September 2019 - September 2023",
    title: "BS Informatics Engineering",
    company: "Perbanas Institute, Jakarta",
    location: "GPA 3.56 / 4.00",
    versions: [],
    points: [
      "Final project: The Implementation of Using Illegal Program on Game Naruto x Boruto Ninja Voltage Using Live Forensics Investigation Method.",
    ],
  },
];

const SIDE_ROLES = [
  {
    date: "February 2021 - Present",
    title: "Game Account Seller - Self-Employed",
    location: "Global marketplace",
    text: "Sold 170+ game accounts with consistently positive feedback and was promoted to forum moderator. Daily English communication with international buyers.",
  },
  {
    date: "August 2022 - September 2022",
    title: "Enumerator Data Entry - Jakpreneur",
    location: "Jakarta, Indonesia",
    text: "Entered and validated data collected by field surveyors.",
  },
  {
    date: "February 2022",
    title: "Inbound Daily Worker - Shopee Warehouse",
    location: "Jakarta, Indonesia",
    text: "Sorted inbound goods by subdistrict alongside the warehouse team.",
  },
];

function Experience() {
  return (
    <main className="page experience">
      <div className="section-heading rise">
        <span className="eyebrow">Career</span>
        <h1>Experience &amp; education</h1>
        <p>
          Three years of Odoo development across four companies, from an internship on
          Odoo 12 to production systems on Odoo 19.
        </p>
      </div>

      <VerticalTimeline lineColor="var(--border-strong)">
        {TIMELINE.map((item) => (
          <VerticalTimelineElement
            key={`${item.company}-${item.date}`}
            className={`vertical-timeline-element--${item.type}`}
            date={item.date}
            contentStyle={{
              background: "var(--bg-elevated)",
              color: "var(--text)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
              boxShadow: "var(--shadow-md)",
            }}
            contentArrowStyle={{ borderRight: "7px solid var(--bg-elevated)" }}
            iconStyle={item.type === "work" ? workIcon : schoolIcon}
            icon={item.type === "work" ? <WorkIcon /> : <SchoolIcon />}
          >
            <h3 className="vertical-timeline-element-title">{item.title}</h3>
            <h4 className="vertical-timeline-element-subtitle">{item.company}</h4>
            <span className="timeline-location">{item.location}</span>

            {item.versions.length > 0 && (
              <div className="timeline-versions">
                {item.versions.map((version) => (
                  <span className="tag tag-accent" key={version}>
                    {version}
                  </span>
                ))}
              </div>
            )}

            <ul className="timeline-points">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </VerticalTimelineElement>
        ))}

        <VerticalTimelineElement
          iconStyle={sideIcon}
          icon={<CodeIcon />}
          date="2017 - 2019"
          contentStyle={{
            background: "var(--bg-elevated)",
            color: "var(--text)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            boxShadow: "var(--shadow-md)",
          }}
          contentArrowStyle={{ borderRight: "7px solid var(--bg-elevated)" }}
        >
          <h3 className="vertical-timeline-element-title">SMA Negeri 100</h3>
          <h4 className="vertical-timeline-element-subtitle">Jakarta, Indonesia</h4>
          <span className="timeline-location">Social Studies</span>
        </VerticalTimelineElement>
      </VerticalTimeline>

      <section className="side-roles">
        <div className="section-heading">
          <span className="eyebrow">Along the way</span>
          <h1>Other roles</h1>
          <p>Work outside software that shaped how I communicate and stay accountable.</p>
        </div>

        <div className="side-grid">
          {SIDE_ROLES.map((role) => (
            <article className="side-card card" key={role.title}>
              <span className="side-date">{role.date}</span>
              <h3>{role.title}</h3>
              <span className="side-location">{role.location}</span>
              <p>{role.text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Experience;

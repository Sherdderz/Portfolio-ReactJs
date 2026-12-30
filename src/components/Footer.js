import React from "react";
import {
  InstagramIcon,
  FacebookIcon,
  LinkedInIcon,
  GithubIcon,
  EmailIcon,
  DownloadIcon,
} from "./Icons";
import { PROFILE } from "../helpers/profile";
import "../styles/Footer.css";

const SOCIALS = [
  { href: PROFILE.linkedin, label: "LinkedIn", icon: <LinkedInIcon /> },
  { href: PROFILE.github, label: "GitHub", icon: <GithubIcon /> },
  { href: `mailto:${PROFILE.email}`, label: "Email", icon: <EmailIcon /> },
  { href: PROFILE.instagram, label: "Instagram", icon: <InstagramIcon /> },
  { href: PROFILE.facebook, label: "Facebook", icon: <FacebookIcon /> },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-copy">
          <h3>Looking for an Odoo Specialist or Full-Stack Developer? Let&apos;s connect.</h3>
          <p>
            Available to discuss ERP implementation, Flutter &amp; PWA apps, or
            practical AI &amp; VPS solutions for your team.
          </p>
          <a className="footer-email" href={`mailto:${PROFILE.email}`}>
            {PROFILE.email}
          </a>

          <a
            className="btn btn-ghost footer-cv"
            href={PROFILE.cv}
            target="_blank"
            rel="noopener noreferrer"
            download="CV-Muhammad-Rizky-Gaez.pdf"
          >
            <DownloadIcon size={17} /> Download CV
          </a>
        </div>

        <div className="footer-social">
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              title={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <span>&copy; {new Date().getFullYear()} Muhammad Rizky Gaez</span>
        <span>Built with ReactJS</span>
      </div>
    </footer>
  );
}

export default Footer;

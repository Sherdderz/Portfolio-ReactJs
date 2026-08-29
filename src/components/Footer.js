import React from "react";
import {
  InstagramIcon,
  FacebookIcon,
  LinkedInIcon,
  GithubIcon,
  EmailIcon,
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
          <h3>Let us build something reliable.</h3>
          <p>
            Open to conversations about Odoo implementation, ERP integration, and
            backend engineering.
          </p>
          <a className="footer-email" href={`mailto:${PROFILE.email}`}>
            {PROFILE.email}
          </a>
        </div>

        <div className="footer-social">
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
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

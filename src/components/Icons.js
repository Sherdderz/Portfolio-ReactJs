import React from "react";

// Set ikon SVG lokal. Dipakai supaya portfolio tidak bergantung pada
// @material-ui/icons v4 yang belum mendukung React 18.

const Svg = ({ size = 22, children, filled = false, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke={filled ? "none" : "currentColor"}
    strokeWidth={filled ? 0 : 1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    {...rest}
  >
    {children}
  </svg>
);

export const MenuIcon = (props) => (
  <Svg {...props}>
    <path d="M3.5 7h17M3.5 12h17M3.5 17h17" />
  </Svg>
);

export const CloseIcon = (props) => (
  <Svg {...props}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Svg>
);

export const MoonIcon = (props) => (
  <Svg {...props}>
    <path d="M20.8 13.4A8.6 8.6 0 1110.6 3.2a6.7 6.7 0 0010.2 10.2z" />
  </Svg>
);

export const SunIcon = (props) => (
  <Svg {...props}>
    <circle cx="12" cy="12" r="4.2" />
    <path d="M12 2.6v2.2M12 19.2v2.2M4.2 12H2M22 12h-2.2M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6" />
  </Svg>
);

export const ArrowForwardIcon = (props) => (
  <Svg {...props}>
    <path d="M4.5 12h15M13.5 6l6 6-6 6" />
  </Svg>
);

export const ArrowBackIcon = (props) => (
  <Svg {...props}>
    <path d="M19.5 12h-15M10.5 6l-6 6 6 6" />
  </Svg>
);

export const DownloadIcon = (props) => (
  <Svg {...props}>
    <path d="M12 3.5v11M7.5 10.5l4.5 4.5 4.5-4.5M4.5 19.5h15" />
  </Svg>
);

export const ExternalLinkIcon = (props) => (
  <Svg {...props}>
    <path d="M14 5h5v5M19 5l-8.5 8.5M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4" />
  </Svg>
);

export const SearchIcon = (props) => (
  <Svg {...props}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M20 20l-3.6-3.6" />
  </Svg>
);

export const PlaceIcon = (props) => (
  <Svg {...props}>
    <path d="M12 21.5s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z" />
    <circle cx="12" cy="10.5" r="2.6" />
  </Svg>
);

export const CheckCircleIcon = (props) => (
  <Svg {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12.3l2.6 2.6L16 9.5" />
  </Svg>
);

export const WorkIcon = (props) => (
  <Svg {...props}>
    <rect x="3" y="7.5" width="18" height="12.5" rx="2.4" />
    <path d="M8.5 7.5V6a2 2 0 012-2h3a2 2 0 012 2v1.5M3 12.5h18" />
  </Svg>
);

export const SchoolIcon = (props) => (
  <Svg {...props}>
    <path d="M12 4l9 4.5-9 4.5-9-4.5L12 4z" />
    <path d="M6.5 11v4.6c0 1.6 2.6 2.9 5.5 2.9s5.5-1.3 5.5-2.9V11M20.5 9v5" />
  </Svg>
);

export const CodeIcon = (props) => (
  <Svg {...props}>
    <path d="M9 17l-5-5 5-5M15 7l5 5-5 5" />
  </Svg>
);

export const EmailIcon = (props) => (
  <Svg {...props}>
    <rect x="2.8" y="5" width="18.4" height="14" rx="2.4" />
    <path d="M3.5 7.5l8.5 6 8.5-6" />
  </Svg>
);

export const GithubIcon = (props) => (
  <Svg filled {...props}>
    <path d="M12 .5C5.73.5.75 5.48.75 11.75c0 4.95 3.21 9.15 7.66 10.63.56.1.77-.24.77-.54 0-.27-.01-1.15-.02-2.09-3.12.68-3.78-1.32-3.78-1.32-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.49-.28-5.11-1.25-5.11-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.7 10.7 0 015.65 0c2.15-1.45 3.09-1.15 3.09-1.15.62 1.55.23 2.7.12 2.98.72.79 1.15 1.79 1.15 3.02 0 4.32-2.62 5.28-5.12 5.55.4.35.76 1.03.76 2.08 0 1.5-.01 2.71-.01 3.08 0 .3.2.65.78.54a11.26 11.26 0 007.64-10.63C23.25 5.48 18.27.5 12 .5z" />
  </Svg>
);

export const LinkedInIcon = (props) => (
  <Svg filled {...props}>
    <path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9h4v12H3V9zm6 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.29-.03-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.85V21H9V9z" />
  </Svg>
);

export const InstagramIcon = (props) => (
  <Svg {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5.2" />
    <circle cx="12" cy="12" r="4.1" />
    <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
  </Svg>
);

export const FacebookIcon = (props) => (
  <Svg filled {...props}>
    <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.93c0-.9.25-1.51 1.54-1.51h1.65V3.65c-.29-.04-1.27-.13-2.42-.13-2.4 0-4.04 1.47-4.04 4.16v2.22H7.5V13h2.73v8h3.27z" />
  </Svg>
);

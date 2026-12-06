export const personalInfo = {
  name: "Humair Ali",
  firstName: "Humair",
  logo: "HA",
  title: "Software Engineer & Security Tooling Developer",
  description:
    "CS student building production-ready developer and security tools — from cross-platform business apps to network analysis and pentesting platforms.",
  email: "humairali2612@gmail.com",
  github: "https://github.com/HumairAli26",
  linkedin: "https://linkedin.com/in/humairali",
  status: "Available for work",
  location: "Lahore, Pakistan",
  focus: "Dev tools & security tooling",
};

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  status: "production" | "development" | "archived";
  statusLabel: string;
  link?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "bizsync",
    title: "BizSync",
    description:
      "Cross-platform business management app (React Native + Expo) with Firebase-backed org accounts, offline-first Firestore sync, invoicing, quotations, inventory, and a live revenue/expense analytics dashboard.",
    tags: ["React Native", "Expo", "Firebase", "TypeScript"],
    status: "production",
    statusLabel: "● Production",
    featured: true,
  },
  {
    id: "reconforge",
    title: "ReconForge",
    description:
      "Assessment platform for network security work — interactive topology map for host discovery, integrated Metasploit and Nuclei engines, live port scanning, an execution log console, and auto-generated assessment reports.",
    tags: ["Python", "Metasploit", "Nuclei", "Security"],
    status: "development",
    statusLabel: "● In Development",
    featured: true,
  },
  {
    id: "secureaudit",
    title: "SecureAudit",
    description:
      "Cross-platform desktop security auditor (Python + PySide6) checking firewall state, disk encryption, patch status, exposed ports, and suspicious processes — producing a 0–100 security score with remediation guidance.",
    tags: ["Python", "PySide6", "Security", "Desktop"],
    status: "production",
    statusLabel: "● Shipped",
  },
  {
    id: "phishguard",
    title: "PhishGuard",
    description:
      "Phishing email detector with risk scoring, homoglyph detection, urgency-language flagging, batch scanning, and a sample vault for testing.",
    tags: ["Python", "Security", "NLP"],
    status: "production",
    statusLabel: "● Shipped",
  },
  {
    id: "passguard",
    title: "PassGuard",
    description:
      "Fully client-side password analyzer — real entropy calculation, multi-vector crack-time estimation, HaveIBeenPwned k-anonymity breach checks, leet-speak and keyboard-walk detection, plus a passphrase generator.",
    tags: ["JavaScript", "ES Modules", "Security"],
    status: "production",
    statusLabel: "● Live",
  },
  {
    id: "network-sniffer",
    title: "Network Sniffer",
    description:
      "Python packet sniffer and analyzer built on Scapy — captures live traffic, flags DNS lookups and HTTP requests in real time, with resilient decoding and clean timestamped logging.",
    tags: ["Python", "Scapy", "Networking"],
    status: "production",
    statusLabel: "● Shipped",
  },
  {
    id: "portfolio",
    title: "This Portfolio",
    description:
      "Next.js 16 portfolio with adaptive device slideshows (desktop screenshots on the laptop/tablet frames, mobile screenshots on the phone frame), a radial skills map, and full dark/light theming.",
    tags: ["Next.js", "TypeScript", "CSS", "Vercel"],
    status: "production",
    statusLabel: "● Live",
  },
];

export interface SkillCategory {
  label: string;
  items: string[];
}

export const skills: SkillCategory[] = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "SQL", "C++", "HTML/CSS"],
  },
  {
    label: "Frameworks",
    items: ["React", "Next.js", "React Native", "Expo", "Node.js", "PySide6"],
  },
  {
    label: "Cloud & Data",
    items: ["Firebase", "Firestore", "Vercel", "REST APIs", "Docker"],
  },
  {
    label: "Security & Tools",
    items: ["Metasploit", "Nuclei", "Scapy", "Git", "Linux", "Wireshark"],
  },
];

// Screenshots used by the device slideshow on the hero section.
// Add more filenames here as you provide them — the carousel picks them up automatically.
export const screenshots = {
  // Wide/landscape shots — shown on the desktop & tablet mockup frames
  desktop: [] as { src: string; label: string }[],
  // e.g. { src: "/screenshots/desktop/reconforge-1.jpg", label: "ReconForge — Topology Map" },

  // Portrait shots — shown on the mobile mockup frame
  mobile: [
    { src: "/screenshots/mobile/invoices.jpg", label: "BizSync — Invoices" },
    { src: "/screenshots/mobile/customers.jpg", label: "BizSync — Customers" },
    { src: "/screenshots/mobile/inventory.jpg", label: "BizSync — Inventory" },
    { src: "/screenshots/mobile/analytics.jpg", label: "BizSync — Analytics" },
  ] as { src: string; label: string }[],
};

// Dashboard-style info panel (replaces the old CLI/terminal contact block)
export const infoPanel = {
  panelTitle: "DEVELOPER INFO",
  fields: [
    { label: "Name", value: personalInfo.name },
    { label: "Focus", value: personalInfo.focus },
    { label: "Location", value: personalInfo.location },
    { label: "Status", value: personalInfo.status, isStatus: true },
  ],
  actions: [
    { label: "Email", href: `mailto:${personalInfo.email}` },
    { label: "GitHub", href: personalInfo.github },
    { label: "LinkedIn", href: personalInfo.linkedin },
  ],
};

export const navLinks = [
  { label: "Work", href: "/work" },
  { label: "Skills", href: "/architecture" },
  { label: "Contact", href: "/contact" },
];

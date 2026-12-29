/** Everything about you that is not a project or a publication lives here. */
export const site = {
  name: "Luca Di Bello",
  url: "https://lucadibello.ch",
  description:
    "Luca Di Bello works on confidential computing, privacy-enhancing technologies and distributed systems.",
  github: "https://github.com/lucadibello",
  linkedin: "https://www.linkedin.com/in/luca-di-bello/",
  source: "https://github.com/lucadibello/lucadibello",
} as const;

export const thesisUrl = "https://thesis.bul.sbu.usi.ch/theses/2521-2526DiBello/pdf";

export const research = [
  {
    title: "Distributed systems",
    body: "I have always been fascinated by systems that serve people at scale and stay available, even under adversarial conditions.",
  },
  {
    title: "Confidential computing",
    body: "Protecting data while it is being processed, so that people can rely on computers they don’t control.",
  },
  {
    title: "Privacy-enhancing technologies",
    body: "Using cryptography to solve real privacy problems. My interests range from differential privacy and secure multi-party computation to zero-knowledge proofs and anonymous communication.",
  },
];

interface HistoryEntry {
  title: string;
  period: string;
  place: string;
  href: string;
  body?: string;
  thesis?: {
    title: string;
    href: string;
    body: string;
    supervisors: string;
    project: { label: string; href: string };
  };
}

export const education: HistoryEntry[] = [
  {
    title: "MSc in Informatics",
    period: "2023 – 2026",
    place: "Università della Svizzera italiana (USI)",
    href: "https://www.usi.ch/en/education/master/informatics",
    body: "Summa cum laude. Specialized in Computer Systems.",
    thesis: {
      title: "Secure Differentially Private Stream Processing",
      href: thesisUrl,
      body: "A framework for analyzing live data streams without exposing the people behind them. It runs the DP-SQLP differential privacy algorithm inside Intel SGX enclaves on Apache Storm, compiling only the privacy logic into the enclave to keep the trusted code small. A non-blocking ZooKeeper protocol keeps parallel enclaves in step, and an extension to the Apache Teaclave Java SDK adds safe multithreading inside each one.",
      supervisors: "Prof. Patrick Eugster and Prof. Pavel Chuprikov",
      project: { label: "Confidential Storm", href: "https://github.com/lucadibello/confidential-storm" },
    },
  },
  {
    title: "Exchange semester, MSc in Computer Science",
    period: "2025",
    place: "École polytechnique fédérale de Lausanne (EPFL)",
    href: "https://www.epfl.ch/en/",
    body: "Courses in privacy-enhancing technologies, software security, network machine learning and computer vision. Course projects included a secure multi-party computation framework and a location service with anonymous credentials.",
  },
  {
    title: "BSc in Computer Science Engineering",
    period: "2020 – 2023",
    place: "University of Applied Sciences and Arts of Southern Switzerland (SUPSI)",
    href: "https://www.supsi.ch/en",
    thesis: {
      title: "Refactoring of IT project to increase security, safety and privacy",
      href: "https://doi.org/10.71910/supsi.5153",
      body: "A practical method for improving the security and privacy of existing IT systems, with guidelines on what to watch for along the way. It draws on the NIST Cybersecurity Framework and the Swiss ICT minimum standard. The case study applies it to a real home automation system, now fully dockerized and self-configuring, with OS hardening, zero-trust access, centralized monitoring and encrypted backups.",
      supervisors: "Prof. Angelo Consoli and Alice Mariotti Nesurini",
      project: { label: "ZeroTrust Your Home", href: "https://github.com/lucadibello/zerotrust-your-home" },
    },
  },
];

export const work: HistoryEntry[] = [
  {
    title: "Software engineer",
    period: "2022 – 2026",
    place: "itflow",
    href: "https://www.itflow.xyz/",
    body: "Four years alongside my studies at a Zurich-based startup, building a project management platform for engineers, architects and construction companies with Next.js, Go and RabbitMQ.",
  },
];

export interface Spec {
  label: string;
  value: string;
  link?: { label: string; href: string };
}

export const toolbox: Spec[] = [
  { label: "Languages", value: "Python, Java, Go, Rust, TypeScript, C, C++" },
  { label: "Frameworks", value: "React, Next.js, Spring, FastAPI" },
  { label: "Databases", value: "PostgreSQL, Redis, Elasticsearch, MongoDB" },
  { label: "Infrastructure", value: "Docker, dev containers, Nix flakes, Traefik, Keycloak" },
  { label: "Security", value: "Intel SGX, fuzzing, zero-trust access" },
];

export const setup: { title: string; id: string; rows: Spec[] }[] = [
  {
    title: "Macs",
    id: "macs",
    rows: [
      { label: "At home", value: "M1 Mac mini" },
      { label: "On the go", value: "16-inch MacBook Pro with an M2 chip" },
      {
        label: "System",
        value: "macOS on both, set up from one Nix flake with nix-darwin and Home Manager.",
        link: { label: "See the config", href: "https://github.com/lucadibello/nix-config" },
      },
      { label: "Window manager", value: "AeroSpace" },
    ],
  },
  {
    title: "Linux laptop",
    id: "linux",
    rows: [
      { label: "Laptop", value: "“fakebook-pro”, a 13-inch MacBook Pro from 2020" },
      {
        label: "System",
        value: "Arch Linux, with a kernel patched to support Apple’s T2 chip.",
        link: { label: "T2 Linux project", href: "https://t2linux.org" },
      },
      {
        label: "Window manager",
        value: "niri.",
        link: { label: "See the config", href: "https://github.com/lucadibello/mbp-niri" },
      },
    ],
  },
  {
    title: "Tools",
    id: "tools",
    rows: [
      {
        label: "Editors",
        value: "Zed, and my own Neovim setup: it started from LazyVim and has grown a lot since.",
        link: { label: "See the Neovim config", href: "https://github.com/lucadibello/nvim" },
      },
      { label: "Terminal", value: "Ghostty with tmux, or Rex" },
      { label: "Shell", value: "zsh with Starship" },
      { label: "Font", value: "JetBrains Mono" },
      {
        label: "Keyboard",
        value: "ZSA Moonlander, a split keyboard. Mine has seven layers, including Colemak, symbols, numpad and mouse.",
        link: { label: "See my layout", href: "https://configure.zsa.io/moonlander/layouts/Oo0Yd/latest/0" },
      },
    ],
  },
];

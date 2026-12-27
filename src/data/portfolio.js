import {
  Code2, CircuitBoard, Server, Wrench, Radio, Lock,
} from 'lucide-react'

export const personalInfo = {
  name: 'Tebogo Legoabe',
  title: 'Software Developer | Electrical & Information Engineer',
  email: 'tebogolegoabe5@gmail.com',
  phone: '+27 71 422 7470',
  location: 'Cape Town, South Africa',
  linkedin: 'https://www.linkedin.com/in/tebogo-legoabe',
  github: 'https://github.com/TebogoLegoabe',
  summary:
    'Software developer and Electrical & Information Engineering honours graduate, leading a project on an NFC-based smart lock at Sedna Inc. I work across C#/.NET services, mobile apps, firmware and hardware, and trace faults from the circuit to the server.',
}

export const experience = [
  {
    date: 'Dec 2026 - Present',
    role: 'Software Developer',
    company: 'Sedna Inc, Cape Town',
    highlights: [
      'Lead a project on an NFC-based smart lock product, working across backend, mobile, firmware and hardware.',
      'Build C#/.NET services and Web APIs, and a .NET MAUI app that communicates with the lock over NFC.',
      'Migrate services from SQL Server to PostgreSQL, and trace faults to their root cause across the whole system.',
    ],
    tech: ['C# .NET', '.NET MAUI', 'NFC', 'PostgreSQL', 'RabbitMQ', 'OpenBao', 'Docker'],
  },
  {
    date: 'Nov 2025 - Dec 2026',
    role: 'Junior Application Developer',
    company: 'Sedna Inc',
    highlights: [
      'Redesigned RabbitMQ messaging with device-specific queues for real-time synchronisation.',
      'Secured device and service communication with mutual TLS, automated certificate management and OAuth 2.0.',
      'Configured and debugged GitLab CI/CD pipelines for Linux and Windows builds.',
    ],
    tech: ['C# .NET', 'SQL Server', 'RabbitMQ', 'Keycloak', 'Step CA', 'mTLS', 'GitLab CI/CD'],
  },
  {
    date: 'Jul 2024 - Present',
    role: 'Co-Founder',
    company: 'OneApplyHub (Pty) Ltd',
    highlights: [
      'Designed the backend architecture for a student application platform.',
      'Led infrastructure and cost planning for a move to AWS serverless.',
    ],
    tech: ['Python', 'Flask', 'React', 'PostgreSQL', 'AWS'],
  },
  {
    date: 'Feb 2024 - Present',
    role: 'Founder',
    company: 'CodevMasters',
    highlights: [
      'Built a live one-on-one tutoring platform, from the Flask backend and React frontend to deployment.',
      'Run the business side, including clients and billing.',
    ],
    tech: ['Python', 'Flask', 'React', 'Railway', 'Vercel'],
  },
  {
    date: 'Feb 2024 - Nov 2025',
    role: 'Teaching Assistant & Lab Maintainer',
    company: 'Wits University',
    highlights: [
      'Ran software development tutorials and lab sessions, and supported marking and assessment.',
      'Maintained and calibrated oscilloscopes, function generators, multimeters and power supplies.',
    ],
    tech: ['Python', 'C++', 'Lab Instrumentation', 'Technical Instruction'],
  },
  {
    date: 'Nov 2022 - Present',
    role: 'Engineering Tutor',
    company: 'Turtlejar Tutoring',
    highlights: [
      'Tutor university engineering students one-on-one in software development, Python and C++.',
      'Coach circuit analysis, mathematics and physics.',
    ],
    tech: ['Python', 'C++', 'Circuit Analysis', 'Mathematics'],
  },
  {
    date: 'Jun-Jul 2022 & Nov-Dec 2023',
    role: 'Student Intern',
    company: 'Schauenburg Systems',
    highlights: [
      'Ran Acceptance Test Procedures on mobile radios and reported the results.',
      'Investigated a recurring EMPI tag fault with an oscilloscope and wrote the Acceptance Test Report.',
      'Designed a battery test jig, and contributed to the user manual for SCASII Manager.',
    ],
    tech: ['Embedded C', 'Hardware Testing', 'ATP/ATR', 'Circuit Analysis', 'Soldering', 'Documentation'],
  },
]

export const skills = [
  {
    icon: Code2,
    title: 'Programming Languages',
    tags: ['C#', 'Python', 'C++', 'C', 'JavaScript', 'SQL', 'Rust', 'Assembly'],
  },
  {
    icon: CircuitBoard,
    title: 'Engineering & Hardware',
    tags: ['Embedded Systems', 'Microcontrollers', 'NFC', 'J-Link Debugging', 'Circuit Design', 'Signal Processing', 'Oscilloscopes', 'Soldering', 'Acceptance Testing'],
  },
  {
    icon: Server,
    title: 'Backend, Mobile & Security',
    tags: ['.NET', '.NET MAUI', 'Flask', 'React', 'REST APIs', 'PostgreSQL', 'SQL Server', 'RabbitMQ', 'OAuth 2.0', 'Keycloak', 'mTLS', 'Step CA', 'OpenBao'],
  },
  {
    icon: Wrench,
    title: 'Tools & Platforms',
    tags: ['Linux/Unix', 'Docker', 'Kubernetes', 'GitLab CI/CD', 'Git & GitHub', 'Postman', 'PgAdmin', 'Railway', 'Vercel', 'MATLAB', 'Power BI', 'CAD'],
  },
]

export const projects = [
  {
    icon: Lock,
    number: '01',
    title: 'NFC Smart Lock',
    description:
      'Smart lock and access-control product at Sedna Inc, spanning .NET backend services, a .NET MAUI mobile app that talks to the lock over NFC, firmware and hardware. Devices and services are secured with OAuth 2.0/Keycloak and mutual TLS, with RabbitMQ handling device-specific messaging. I currently lead a project on it.',
    tech: ['C# .NET', '.NET MAUI', 'NFC', 'PostgreSQL', 'RabbitMQ', 'Keycloak', 'mTLS'],
  },
  {
    icon: Server,
    number: '02',
    title: 'OneApplyHub 2.0',
    description:
      'Student accommodation platform for discovering verified residences, comparing options, submitting guided applications, tracking status, and managing admin workflows with secure authentication.',
    tech: ['React 19', 'Flask', 'PostgreSQL', 'JWT', 'Docker'],
  },
  {
    icon: Code2,
    number: '03',
    title: 'CodevMasters',
    link: 'https://codevmasters.com',
    description:
      'Private peer tutoring platform connecting coding students and tutors with role-based dashboards, tutoring requests, tutor applications, bookings, earnings tracking, and admin review tools.',
    tech: ['React', 'TypeScript', 'Flask', 'SQLAlchemy', 'Railway'],
  },
  {
    icon: Radio,
    number: '04',
    title: 'Embedded Device Validation',
    description:
      'Validation work on mining-safety communication devices at Schauenburg Systems: Acceptance Test Procedures on mobile radios, circuit-level fault diagnosis, test reporting, and a custom battery test jig.',
    tech: ['Embedded C', 'Hardware Testing', 'ATP/ATR', 'Circuit Analysis'],
  },
]

export const stats = [
  { value: skills[0].tags.length, label: 'Languages' },
  { value: 4, suffix: '+', label: 'Years Tutoring' },
  { value: projects.length, label: 'Featured Projects' },
  { value: 2, label: 'Platforms Founded' },
]

export const education = [
  {
    year: '2020 - 2025',
    degree: 'BSc (Hons) Electrical & Information Engineering',
    school: 'Wits University, Johannesburg',
    detail: 'A for both the final-year design and investigation projects.',
  },
  {
    year: '2022 - 2023',
    degree: 'Software Engineering (Back-end)',
    school: 'ALX Africa',
  },
  {
    year: 'Jan 2026',
    degree: 'Foundational C# with Microsoft',
    school: 'freeCodeCamp certification',
  },
  {
    year: 'Jul 2024',
    degree: 'AI Career Essentials',
    school: 'ALX Africa certification',
  },
]

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

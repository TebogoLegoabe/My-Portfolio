import {
  Code2, CircuitBoard, Server, Wrench, Shield, Radio, Zap, Lock,
} from 'lucide-react'

export const personalInfo = {
  name: 'Tebogo Legoabe',
  title: 'Software Developer & Electrical Engineer',
  email: 'tebogolegoabe5@gmail.com',
  phone: '+27 71 422 7470',
  location: 'Cape Town, South Africa',
  linkedin: 'https://www.linkedin.com/in/tebogo-legoabe',
  github: 'https://github.com/TebogoLegoabe',
  summary:
    'Software developer and Electrical & Information Engineering honours graduate, leading a project on an NFC-based smart lock at Sedna Inc. I work across C#/.NET services, mobile apps, firmware and hardware, and trace faults from the circuit to the server.',
}

export const roles = [
  'Software Developer',
  'Electrical & Information Engineer',
  'Backend Developer',
  '.NET Developer',
  'Founder of CodevMasters',
]

export const experience = [
  {
    date: 'Dec 2026 - Present',
    role: 'Software Developer',
    company: 'Sedna Inc, Cape Town',
    description:
      'Leading a project on an NFC-based smart lock product across backend, mobile, firmware and hardware. Building C#/.NET services and Web APIs, plus a .NET MAUI app that communicates with the lock over NFC. Migrating services from SQL Server to PostgreSQL, and tracing faults to their root cause across the whole system.',
    tech: ['C# .NET', '.NET MAUI', 'NFC', 'PostgreSQL', 'RabbitMQ', 'OpenBao', 'Docker'],
  },
  {
    date: 'Nov 2025 - Dec 2026',
    role: 'Junior Application Developer',
    company: 'Sedna Inc',
    description:
      'Redesigned RabbitMQ messaging with device-specific queues for real-time synchronisation, and implemented a unique device identifier stored in both the database and the physical devices. Secured device and service communication with mutual TLS, automated certificate management and OAuth 2.0. Configured and debugged GitLab CI/CD pipelines for Linux and Windows builds.',
    tech: ['C# .NET', 'SQL Server', 'RabbitMQ', 'Keycloak', 'Step CA', 'mTLS', 'GitLab CI/CD'],
  },
  {
    date: 'Jul 2024 - Present',
    role: 'Co-Founder',
    company: 'OneApplyHub (Pty) Ltd',
    description:
      'Designed the backend architecture for a student application platform, and led infrastructure and cost planning for a move to AWS serverless.',
    tech: ['Python', 'Flask', 'React', 'PostgreSQL', 'AWS'],
  },
  {
    date: 'Feb 2024 - Present',
    role: 'Founder',
    company: 'CodevMasters',
    description:
      'Built and run a live one-on-one tutoring platform, from the Flask backend and React frontend to deployment, clients and billing.',
    tech: ['Python', 'Flask', 'React', 'Railway', 'Vercel'],
  },
  {
    date: 'Feb 2024 - Nov 2025',
    role: 'Teaching Assistant & Lab Maintainer',
    company: 'Wits University',
    description:
      'Conducted software development tutorials and laboratory sessions. Maintained and calibrated lab equipment including oscilloscopes, function generators, multimeters, and power supplies.',
    tech: ['Python', 'C++', 'Lab Instrumentation', 'Technical Instruction'],
  },
  {
    date: 'Nov 2022 - Present',
    role: 'Engineering Tutor',
    company: 'Turtlejar Tutoring',
    description:
      'Individual tutoring in software development, Python, C++, circuit analysis, mathematics, and physics for university engineering students.',
    tech: ['Python', 'C++', 'Circuit Analysis', 'Mathematics'],
  },
  {
    date: 'Jun-Jul 2022 & Nov-Dec 2023',
    role: 'Student Intern',
    company: 'Schauenburg Systems',
    description:
      'Tested, validated, and analyzed embedded systems and communication devices. Ran Acceptance Test Procedures on mobile radios, compiled technical reports, diagnosed EMPI tag faults, designed a battery test jig, and contributed user documentation for SCASII Manager.',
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
      'Smart lock and access-control product at Sedna Inc, spanning .NET backend services, a .NET MAUI mobile app that talks to the lock over NFC, firmware and hardware. I currently lead a project on it.',
    tech: ['C# .NET', '.NET MAUI', 'NFC', 'PostgreSQL', 'OpenBao'],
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
    icon: Shield,
    number: '04',
    title: 'Secure Communication Platform',
    description:
      'Enterprise messaging infrastructure with OAuth 2.0/Keycloak SSO, mTLS certificate automation through Step CA, and RabbitMQ exchange patterns for device-specific routing.',
    tech: ['C# .NET', 'RabbitMQ', 'Keycloak', 'Docker', 'PostgreSQL'],
  },
  {
    icon: Radio,
    number: '05',
    title: 'Embedded Systems Validation Suite',
    description:
      'Full product validation cycle for communication devices, covering Acceptance Test Procedures on mobile radios, fault diagnosis, battery test jig design, and compliance reporting.',
    tech: ['Embedded C', 'Hardware Testing', 'ATP/ATR', 'Circuit Analysis'],
  },
  {
    icon: Zap,
    number: '06',
    title: 'Battery Test Jig',
    description:
      'Designed and built a custom hardware test jig for battery testing, with cross-team collaboration on supporting documentation and tooling.',
    tech: ['Circuit Design', 'Soldering', 'Hardware Prototyping'],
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

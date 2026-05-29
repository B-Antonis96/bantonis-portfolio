export type Project = {
  slug: string;
  title: string;
  summary: string;
  details: string[];
  role: string;
  context: string;
  goals: string[];
  approach: string[];
  results: string[];
  risks: string[];
  systemOverview: string[];
  stack: string[];
  timeline: string;
  tags: string[];
  links: { label: string; href: string }[];
  highlights: string[];
  featured?: boolean;
  media: {
    type: 'image' | 'video' | 'embed';
    src: string;
    alt?: string;
    caption?: string;
  }[];
};

export type Profile = {
  name: string;
  role: string;
  location: string;
  email: string;
  github?: string;
  linkedin?: string;
  tagline: string;
};

export type ExperienceItem = {
  company: string;
  title: string;
  period: string;
  summary: string;
  highlights: string[];
  // Optional case-study links let timeline entries grow into standalone pages when needed.
  caseStudyHref?: string;
  caseStudyLabel?: string;
};

export const homeContent = {
  hero: {
    avatarAltSuffix: 'avatar',
    primaryCtaLabel: 'View projects',
    linkedinLabel: 'LinkedIn',
    githubLabel: 'GitHub',
  },
  metrics: {
    heading: 'Impact Snapshot',
    description: 'Operational focus, measured by reliability and delivery outcomes.',
  },
  featuredProjects: {
    heading: 'Featured Projects',
    subheading: 'Highlights with media case studies.',
  },
  experience: {
    heading: 'Experience',
    description: 'Focused on reliability, automation, and clear operational outcomes.',
    fallbackCaseStudyLabel: 'Read case study',
  },
  about: {
    heading: 'About',
    paragraphs: [
      'I’m a DevOps-oriented student and builder who enjoys turning infrastructure and delivery work into clear, repeatable systems. I focus on reliability, automation, and clarity, with a strong interest in platform engineering, observability, and operational safety.',
      'Most of my work revolves around Linux, CI/CD, Kubernetes, scripting, and documentation that helps teams move faster with less friction. I prefer practical solutions, clean structure, and systems that are easy to understand and maintain.',
    ],
    downloadCvLabel: 'Download CV',
    cvHref: '/Bryan-Antonis-CV.md',
    cvDownloadName: 'Bryan-Antonis-CV.md',
    skillsHeading: 'Skills',
  },
  contact: {
    heading: 'Contact',
    description: 'Drop a message. (Later you can wire this to a Spring Boot API, email, or database.)',
    fields: {
      name: {
        label: 'Name',
        placeholder: 'Your name',
      },
      email: {
        label: 'Email',
        placeholder: 'Your email',
      },
      message: {
        label: 'Message',
        placeholder: 'Your message',
      },
    },
    sendLabel: 'Send',
    resetLabel: 'Reset',
    successMessage: 'Message sent!',
    errorMessage: 'Something went wrong.',
  },
};

export const profile: Profile = {
  name: 'Bryan Antonis',
  role: 'DevOps Engineer',
  location: 'Belgium',
  email: 'bryan.antonis96@gmail.com',
  github: 'https://github.com/B-Antonis96',
  linkedin: 'https://linkedin.com/in/bryan-antonis',
  tagline: 'I build reliable platforms, automate everything, and ship clean systems.',
};

export const skills = [
  'Kubernetes / OpenShift',
  'CI/CD (GitLab, Tekton)',
  'Linux / Networking',
  'IaC (Ansible, Terraform)',
  'Observability (Prometheus, Grafana)',
  'Java / Spring',
  'Python'
];

export const metrics = [
  // These are broad portfolio signals rather than hard SLA-style guarantees.
  { label: 'Automation Coverage', value: '70%+' },
  { label: 'Uptime Target', value: '99.9%' },
  { label: 'Deploy Lead Time', value: '< 1 day' },
  { label: 'Environments Managed', value: '5' },
];

export const experience: ExperienceItem[] = [
  {
    company: 'School Project / Lab',
    title: 'DevOps Engineer (Portfolio)',
    period: '2024 — Present',
    summary:
      'Built GitOps workflows, observability stacks, and safe migration tooling in a homelab + lab setting.',
    highlights: [
      'Standardized CI/CD pipelines with reusable templates',
      'Designed monitoring dashboards aligned to SLOs',
      'Automated backup validation with scheduled restore tests',
    ],
  },
  {
    company: 'Stage / Internship',
    title: 'DevOps / Platform Engineer',
    period: '2023 — 2024',
    summary:
      'Supported platform reliability and automation for internal teams.',
    caseStudyHref: '/internship',
    caseStudyLabel: 'Read internship case study',
    highlights: [
      'Improved deployment safety with health checks',
      'Documented runbooks and incident response steps',
      'Reduced manual ops through scripting and IaC',
    ],
  },
];

export const projects: Project[] = [
  {
    slug: 'homelab-platform',
    title: 'Homelab Platform',
    summary: 'A modular Kubernetes homelab with GitOps, monitoring and automated backups.',
    details: [
      'Built a GitOps flow for cluster changes using pull requests, promotion gates, and automated drift detection.',
      'Standardized observability with Prometheus and Grafana dashboards focused on SLOs.',
      'Implemented automated backup workflows with scheduled validation restores.',
    ],
    role: 'Platform / DevOps Engineer',
    context:
      'Needed a reliable, reproducible platform for experiments and learning while keeping operational risk low.',
    goals: [
      'Codify cluster changes to reduce manual drift',
      'Create a repeatable observability baseline',
      'Validate backups with automated restore tests',
    ],
    approach: [
      'GitOps workflow for infrastructure and app deployments',
      'SLO-driven dashboards and alert thresholds',
      'Backup jobs with scheduled restore verification',
    ],
    results: [
      'Faster, auditable deployments with rollback paths',
      'Consistent monitoring views across services',
      'Validated recovery workflows with periodic tests',
    ],
    risks: [
      'Config drift from manual changes',
      'Alert fatigue from noisy metrics',
      'Backup corruption without verification',
    ],
    systemOverview: [
      'K3s cluster with GitOps controller',
      'Prometheus + Grafana for metrics and dashboards',
      'Backup operator with scheduled restore checks',
    ],
    stack: ['Kubernetes', 'Argo CD', 'Prometheus', 'Grafana', 'Ansible'],
    timeline: 'Q1 2024 — ongoing',
    featured: true,
    tags: ['Kubernetes', 'GitOps', 'Monitoring'],
    links: [],
    highlights: [
      'GitOps deployment pipeline and environment promotion',
      'Cluster monitoring with alerting and dashboards',
      'Automated backups and restore testing',
    ],
    media: [
      { type: 'image', src: '/globe.svg', alt: 'Cluster topology diagram' },
      { type: 'image', src: '/window.svg', alt: 'Observability dashboard' },
    ],
  },
  {
    slug: 'ceph-migration',
    title: 'Ceph Migration Toolkit',
    summary: 'Scripts and playbooks to migrate storage workloads safely with checks and reporting.',
    details: [
      'Created pre-flight health checks to reduce risky migrations.',
      'Parallelized data movement to shorten cutover windows.',
      'Added audit logs and rollback playbooks for safer recovery.',
    ],
    role: 'DevOps Engineer (Automation & Storage)',
    context:
      'Legacy storage migrations had high risk and long maintenance windows.',
    goals: [
      'Reduce migration risk with health gates',
      'Shorten cutover windows with parallel copy',
      'Keep an audit trail and rollback plan',
    ],
    approach: [
      'Pre-flight validation scripts with hard failure gates',
      'Parallelized data copy with progress reporting',
      'Rollback playbooks and structured audit logs',
    ],
    results: [
      'Lower risk migrations through automated checks',
      'Faster cutovers with parallel workflows',
      'Clear audit trail for compliance and post-mortems',
    ],
    risks: [
      'Data inconsistency across nodes',
      'Unexpected performance impact during migration',
      'Lack of rollback documentation',
    ],
    systemOverview: [
      'Ceph cluster health checks',
      'Ansible orchestration for migration runs',
      'Structured logging + reporting output',
    ],
    stack: ['Ceph', 'Ansible', 'Python', 'Linux'],
    timeline: 'Q3 2023',
    featured: true,
    tags: ['Ceph', 'Ansible', 'Storage'],
    links: [],
    highlights: [
      'Pre-flight validation + health gates',
      'Parallelized migration workflow',
      'Rollback strategy and audit logs',
    ],
    media: [
      {
        type: 'image',
        src: '/projects/ceph-migration.svg',
        alt: 'Ceph migration toolkit preview',
      },
      { type: 'image', src: '/window.svg', alt: 'Playbook run summary' },
    ],
  },
];

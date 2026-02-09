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

export const profile = {
  name: 'Bryan Antonis',
  role: 'DevOps Engineer',
  location: 'Belgium',
  email: 'bryan.antonis96@gmail.com',
  github: 'https://github.com/B-Antonis96',
  // TODO: replace with your real LinkedIn URL.
  linkedin: 'https://www.linkedin.com/in/youruser',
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
  { label: 'Automation Coverage', value: '70%+' },
  { label: 'Uptime Target', value: '99.9%' },
  { label: 'Deploy Lead Time', value: '< 1 day' },
  { label: 'Environments Managed', value: '5' },
];

export const experience = [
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
    links: [
      // TODO: replace placeholder URLs with real links.
      { label: 'GitHub', href: 'https://github.com/youruser/project' },
      { label: 'Live Demo', href: 'https://example.com' },
    ],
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
    links: [
      // TODO: replace placeholder URL with a real case study link.
      { label: 'Case study', href: 'https://example.com' },
    ],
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

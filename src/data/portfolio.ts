export type Project = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  links: { label: string; href: string }[];
  highlights: string[];
};

export const profile = {
  name: 'Bryan Antonis',
  role: 'DevOps Engineer',
  location: 'Belgium',
  email: 'bryan.antonis96@gmail.com',
  github: 'https://github.com/B-Antonis96',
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

export const projects: Project[] = [
  {
    slug: 'homelab-platform',
    title: 'Homelab Platform',
    summary: 'A modular Kubernetes homelab with GitOps, monitoring and automated backups.',
    tags: ['Kubernetes', 'GitOps', 'Monitoring'],
    links: [
      { label: 'GitHub', href: 'https://github.com/youruser/project' },
      { label: 'Live Demo', href: 'https://example.com' },
    ],
    highlights: [
      'GitOps deployment pipeline and environment promotion',
      'Cluster monitoring with alerting and dashboards',
      'Automated backups and restore testing',
    ],
  },
  {
    slug: 'ceph-migration',
    title: 'Ceph Migration Toolkit',
    summary: 'Scripts and playbooks to migrate storage workloads safely with checks and reporting.',
    tags: ['Ceph', 'Ansible', 'Storage'],
    links: [{ label: 'Case study', href: 'https://example.com' }],
    highlights: [
      'Pre-flight validation + health gates',
      'Parallelized migration workflow',
      'Rollback strategy and audit logs',
    ],
  },
];

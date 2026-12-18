import type { ContentListVariant } from '@/types/content';

////////////////////////////
//// PORTFOLIO DATA TYPES ///
////////////////////////////

// Type ExternalLink: Describes external navigation buttons for projects and evidence.
export type ExternalLink = {
  label: string;
  href: string;
};

// Type DocumentLink: Describes downloadable documents or documents that will be added later.
export type DocumentLink = {
  title: string;
  description?: string;
  href?: string;
  format?: string;
  required?: boolean;
  available?: boolean;
  openInNewTab?: boolean;
  passwordProtected?: boolean;
};

// Type MediaItem: Normalizes images, videos, and embeds for project media.
export type MediaItem = {
  type: 'image' | 'video' | 'embed';
  src: string;
  alt?: string;
  caption?: string;
  // Shows the whole image in project cards instead of cropping it to 16:9.
  previewFit?: 'contain';
};

// Type SkillGroup: One labelled group of skills on the profile.
export type SkillGroup = {
  title: string;
  items: string[];
};

// Type CodeExample: Points one project to a full source file rendered inline with syntax highlighting.
export type CodeExample = {
  title: string;
  description?: string;
  fileName: string;
  language: string;
  sourcePath: string;
};

// Type ContactItem: Describes a contact row with an optional clickable link.
export type ContactItem = {
  label: string;
  value: string;
  href?: string;
};

// Type SocialItem: Describes an external profile shown as a social link.
export type SocialItem = {
  label: string;
  href: string;
};

// Type ProjectTextSection: Lets a project define one extra titled text section.
export type ProjectTextSection = {
  title: string;
  body: string;
};

// Type ProjectListSection: Lets a project define one extra titled list section.
export type ProjectListSection = {
  title: string;
  items: string[];
  listVariant?: ContentListVariant;
};

// Type Project: Describes the project case sections shown on project overview and detail pages.
export type Project = {
  slug: string;
  title: string;
  summary: string;
  role?: string;
  timeline?: string;
  tags?: string[];
  goal?: string[];
  approach?: string[];
  outcome?: string[];
  overview?: string[];
  // Block projectOptionalDetails: Keeps supporting case-study fields available without mandatory rendering.
  contribution?: string[];
  teamContext?: string;
  artifacts?: string[];
  customTextSection?: ProjectTextSection;
  customListSection?: ProjectListSection;
  stack: string[];
  links?: ExternalLink[];
  documents?: DocumentLink[];
  media?: MediaItem[];
  codeExamples?: CodeExample[];
};

// Type Profile: Describes the core identity reused by the hero, footer, and metadata.
export type Profile = {
  name: string;
  role: string;
  location: string;
  email: string;
  github?: string;
  linkedin?: string;
  tagline: string;
};

// Type ProfileTimelineItem: Describes one step of the trajectory shown in the profile section.
export type ProfileTimelineItem = {
  period: string;
  title: string;
  organisation: string;
  description: string;
};

// Type ExperienceItem: Describes work experience with sections and an optional technology list.
export type ExperienceItem = {
  slug: string;
  company: string;
  title: string;
  period: string;
  location?: string;
  employmentType?: string;
  sections: {
    label: string;
    items: string[];
    listVariant?: ContentListVariant;
  }[];
  technologies?: string[];
};

// Type EducationItem: Describes one compact education row.
export type EducationItem = {
  slug: string;
  programme: string;
  institution: string;
  period: string;
  note?: string;
  description?: string;
};

////////////////////////////
//// HOME CONTENT DATA ///
////////////////////////////

// Block homeContent: Bundles copy and image metadata for the homepage hero, experience, and about sections.
export const homeContent = {
  hero: {
    eyebrow: 'DevOps · Platforms · Self-hosted AI',
    title: 'DevOps Engineer building Kubernetes platforms and running LLM inference on my own hardware.',
    purpose:
      'I have worked in IT professionally since 2021. I automate infrastructure, keep platforms reliable and increasingly run large language models in-house: choosing the right model, fitting it on the GPU that is available, serving it behind one API and connecting it to real tools and data.',
    image: {
      src: '/bryan.webp',
      width: 1169,
      height: 1200,
    },
    primaryCtaLabel: 'View projects',
    primaryCtaHref: '/projects/',
    secondaryCtaLabel: 'Experience',
    secondaryCtaHref: '/experience/',
    profileCtaLabel: 'cat profile.md',
    photoAltSuffix: 'profile photo',
  },
  featuredProjectSlugs: ['self-hosted-llm-inference', 'homelab-platform', 'pico-door-alarm'],
  experience: {
    heading: 'Experience',
    description:
      'Work experience, responsibilities and technical scope.',
    allExperienceLabel: 'All experience',
  },
  profile: {
    heading: 'Profile',
    intro:
      'DevOps engineer since 2021, working between software, infrastructure and, more and more, AI inference.',
    image: {
      src: '/avatar.webp',
      width: 630,
      height: 750,
    },
    paragraphs: [
      'In my job as a DevOps Engineer I work with Linux, OpenShift and Kubernetes, Ceph storage, CI/CD with GitLab, Jenkins and Tekton, Ansible, the Elastic Stack and the internal tooling that development teams rely on. My focus is automation, reproducible environments and systems that stay up, and documentation that others can actually use.',
      'From 2022 to 2026 I combined that job with a work-study track and completed my bachelor in Applied Computer Science at Thomas More cum laude.',
      'Lately much of my time goes to self-hosted AI. I run open-weight LLMs with llama.cpp, vLLM and Ollama, put them behind a single OpenAI-compatible gateway and connect them to tools through MCP. I have hands-on experience on my own RTX 5060 Ti, on NVIDIA DGX Spark, on enterprise datacenter GPUs and on an Intel laptop GPU with 64 GB of RAM, and I care about the practical side: what fits in VRAM, how fast it answers, what it costs and how the data stays private.',
      'At home all of this runs on a Talos Kubernetes cluster that I treat like production: configuration in Git, secrets in OpenBao, my own certificate authority, monitoring and nightly backups.',
      'Outside of that I like working with electronics and IoT, such as my Pico door alarm, and I mod games and build small games in Unity.',
    ],
    trajectoryHeading: 'Trajectory',
    trajectory: [
      {
        period: '2021 - Present',
        title: 'DevOps Engineer',
        organisation: 'Imas NV',
        description:
          'Automation, Linux, OpenShift/Kubernetes, Ceph, the Elastic Stack, GitLab, Jenkins, Tekton and Ansible in an internal IT organisation. Recently also self-hosted LLM inference and AI tooling. From 2022 to 2026 combined with a work-study bachelor.',
      },
      {
        period: '2023 - Present',
        title: 'Homelab platform',
        organisation: 'Personal',
        description:
          'From Podman on Rocky Linux, via OKD, to a single-node Talos Kubernetes cluster with an NVIDIA GPU, internal DNS and certificates, secrets management and monitoring.',
      },
      {
        period: '2026 - Present',
        title: 'Self-hosted AI & inference',
        organisation: 'Homelab, DGX Spark & datacenter GPUs',
        description:
          'LLM serving with llama.cpp, vLLM and Ollama, LiteLLM gateways, Open WebUI, MCP tools and image generation, from a consumer GPU at home to DGX Spark and enterprise datacenter GPUs.',
      },
    ] satisfies ProfileTimelineItem[],
    fullExperienceLabel: 'View full experience',
    photoAltSuffix: 'profile photo',
    contactHeading: 'Contact Details',
    socialsHeading: 'Socials',
    skillsHeading: 'Skills',
  },
};

//////////////////////
//// PROFILE DATA ///
//////////////////////

// Block profile: Central personal details reused by components.
export const profile: Profile = {
  name: 'Bryan Antonis',
  role: 'DevOps Engineer · Platforms & AI Inference',
  location: 'Belgium',
  email: 'bryan-antonis@hotmail.com',
  github: 'https://github.com/B-Antonis96',
  linkedin: 'https://linkedin.com/in/bryan-antonis',
  tagline:
    'Kubernetes platforms, automation and self-hosted LLM inference.',
};

////////////////////////
//// CONTACT DATA ///
////////////////////////

// Block aboutContacts: Converts profile details into contact rows on the about section.
export const aboutContacts: ContactItem[] = [
  {
    label: 'Location',
    value: profile.location,
  },
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
];

// Block aboutSocials: Builds social links and filters out missing profile URLs.
export const aboutSocials: SocialItem[] = [
  {
    label: 'LinkedIn',
    href: profile.linkedin ?? '',
  },
  {
    label: 'GitHub',
    href: profile.github ?? '',
  },
].filter((item) => item.href);

////////////////////
//// SKILLS DATA ///
////////////////////

// Block skillGroups: Core skills grouped by area, shown as tag chips on the profile.
export const skillGroups: SkillGroup[] = [
  {
    title: 'Platform',
    items: ['Kubernetes', 'OpenShift', 'Talos Linux', 'Ceph', 'Helm', 'Kustomize', 'Linux', 'Networking'],
  },
  {
    title: 'AI & inference',
    items: ['llama.cpp', 'vLLM', 'Ollama', 'LiteLLM', 'Open WebUI', 'MCP', 'NVIDIA GPUs', 'DGX Spark', 'Intel GPUs'],
  },
  {
    title: 'CI/CD & automation',
    items: ['GitLab (admin)', 'Jenkins', 'Tekton', 'Ansible', 'Python', 'Bash'],
  },
  {
    title: 'Operations & security',
    items: ['Incident response', 'Disaster recovery', 'Elasticsearch', 'Logstash', 'Kibana', 'Fleet & Beats', 'Prometheus', 'Grafana', 'Internal PKI / SSL', 'OpenBao'],
  },
  {
    title: 'Also',
    items: ['Documentation', 'MediaWiki', 'Electronics & IoT', 'Unity'],
  },
];

////////////////////////
//// EXPERIENCE DATA ///
////////////////////////

// Block experience: Work experience entries for the experience page and optional previews.
export const experience: ExperienceItem[] = [
  {
    slug: 'devops-engineer',
    company: 'Imas NV',
    title: 'DevOps Engineer',
    period: '2021 - Present',
    sections: [
      {
        label: 'Context',
        listVariant: 'plain',
        items: [
          'DevOps role between software development, infrastructure and internal platform support.',
          'Part of the Strategy & Innovation team in an internal IT organisation, working on application platforms, private cloud and factory-related systems.',
        ],
      },
      {
        label: 'Focus',
        items: [
          'Improve the tools, environments and automation used by development and IT teams.',
          'Support Linux, OpenShift, Kubernetes and application environments.',
          'Manage three Ceph storage clusters, one of them in production.',
          'Administer the internal GitLab instance and maintain Jenkins, Tekton, OpenProject and a MediaWiki documentation platform I set up.',
          'Build self-hosted LLM inference and AI tooling, including local inference on an Intel laptop GPU.',
        ],
      },
      {
        label: 'Selected work',
        items: [
          'Handled incident response and recovery on production Ceph storage and OpenShift clusters.',
          'Restored business-critical systems from backups under time pressure.',
          'Designed and tested backup and recovery procedures, so restores work when they are needed.',
          'Automated recurring infrastructure and application tasks with Ansible, scripting and CI/CD tooling.',
          'Distribute software, configuration and own services to private-cloud VMs and devices with Ansible.',
          'Manage logging and monitoring with the Elastic Stack: Elasticsearch, Logstash, Kibana, Fleet, Beats and Elastic Agent.',
          'Run an internal certificate authority, so internal services use SSL everywhere.',
          'Worked on Jenkins and Tekton pipelines, contributed to environment automation for application servers and container platforms, and wrote documentation others can rely on.',
          'Supported technical troubleshooting for colleagues and platform-related issues.',
        ],
      },
      {
        label: 'Technical scope',
        listVariant: 'plain',
        items: [
          'Linux, systemd, OpenShift, Kubernetes, Podman, Ceph, VMware, iDRAC and virtual machines.',
          'Ansible, Bash, PowerShell, Python, Jenkins, Tekton, GitLab and Java/Groovy pipeline logic.',
          'Elastic Stack, SNMP, Grafana, internal PKI and SSL certificates, WildFly-based application environments and MediaWiki.',
        ],
      },
    ],
    technologies: [
      'Linux / systemd',
      'OpenShift / Kubernetes / Podman',
      'Ceph',
      'Ansible',
      'Jenkins / Tekton',
      'GitLab (admin)',
      'Elastic Stack / Fleet / Beats',
      'Internal PKI / SSL',
      'MediaWiki',
      'Python / Bash / PowerShell',
      'Java / Groovy / WildFly',
      'SNMP / Grafana',
      'VMware / VMs / iDRAC',
      'LLM inference',
    ],
  },
];

///////////////////////
//// EDUCATION DATA ///
///////////////////////

// Block education: Compact education rows shown under work experience.
export const education: EducationItem[] = [
  {
    slug: 'bachelor-applied-computer-science',
    programme: 'Bachelor in Applied Computer Science',
    institution: 'Thomas More',
    period: '2022 - 2026',
    note: 'Cum laude',
    description: 'Work-study track, completed alongside my job as a DevOps Engineer.',
  },
  {
    slug: 'graduate-programming',
    programme: 'Graduate in Programming',
    institution: 'Thomas More',
    period: '2019 - 2021',
    note: 'Cum laude',
  },
];

////////////////////
//// PROJECT DATA ///
////////////////////

// Block projects: Project cases that feed the project browser and detail pages.
export const projects: Project[] = [
  {
    slug: 'self-hosted-llm-inference',
    title: 'Self-hosted LLM Inference on Kubernetes',
    summary:
      'A private AI stack on my Talos Kubernetes cluster: open-weight LLMs served by llama.cpp on a single 16 GB RTX 5060 Ti, behind one OpenAI-compatible gateway, with a chat interface, document search, own tooling and local image generation. Nothing leaves the house.',
    role: 'Owner / Platform & AI Engineer',
    timeline: 'Personal project: 2026 - Ongoing',
    tags: ['LLM Inference', 'llama.cpp', 'Kubernetes', 'LiteLLM', 'MCP', 'GPU'],
    goal: [
      'Run capable open-weight models locally instead of sending data to a cloud API.',
      'Fit 35B-class Mixture-of-Experts models on one 16 GB consumer GPU without giving up context length.',
      'Offer one stable, OpenAI-compatible endpoint for chat, IDE agents, scripts and bots, so the model behind it can change without touching any client.',
      'Connect the models to my own data and services.',
    ],
    approach: [
      'Chose llama.cpp in router mode over vLLM for this GPU: it loads models on demand, unloads the least recently used one when VRAM is full and keeps MoE experts that do not fit in system RAM.',
      'Put LiteLLM in front as the single entry point, so every client talks to a fixed model name and all configuration lives in one place.',
      'Benchmarked instead of guessing: a setting only stayed after it was measured on real prompts.',
      'Shared the GPU between text and image models through NVIDIA time-slicing.',
    ],
    outcome: [
      'Qwen4-35B-A3B (MoE, with vision) at a 256k context and ~44 tokens/s on a 16 GB GPU, with the remaining experts in 64 GB of RAM.',
      'One gateway used by the chat interface, an IDE coding agent, scripts and a Telegram bot.',
      'Document search (RAG) with a local embedding model and a GPU reranker.',
      'Reproducible: manifests and configuration in Git, secrets in OpenBao, Postgres through CloudNativePG and nightly backups to S3 storage on the NAS.',
      'GPU usage, memory and temperature in Grafana through the NVIDIA DCGM exporter.',
    ],
    overview: [
      'Hardware: Intel NUC 11 Extreme (i7-11700B, 8 cores), 64 GB RAM and an RTX 5060 Ti (Blackwell) with 16 GB VRAM.',
      'Talos Linux with the NVIDIA open kernel modules, container toolkit and device plugin; the GPU is time-sliced into four schedulable units.',
      'llama-server (router mode, CUDA 12) serves the chat, embedding and reranking models from one Deployment.',
      'Open WebUI as chat interface, LiteLLM as gateway, a private SearXNG for web search and own MCP tools for internal data.',
    ],
    customTextSection: {
      title: 'Fitting a 35B model on 16 GB',
      body:
        'Qwen4-35B-A3B has 35B parameters but only 3B active per token. llama.cpp keeps attention, the KV cache and as many experts as fit on the GPU, and the rest in system RAM. The KV cache is quantised to q8_0 and only the 10 full-attention layers keep one, so a 256k context costs about 2.7 GiB of VRAM. An 11.5 GB n-gram table is read from disk on demand instead of being loaded. Measured during an answer with the same 35B-A3B layout: about 55 W on the GPU and 56 W on the CPU.',
    },
    customListSection: {
      title: 'Tuning lessons',
      items: [
        'A micro-batch of 2048 instead of 512 means four times fewer expert copies over PCIe: prompt processing went from 213 to 525 tokens/s on a 10K-token prompt.',
        'Speculative decoding through the model\'s MTP head was measured and switched off: with experts in system RAM it cost more than it gained (750 instead of 860 tokens/s prompt processing).',
        'Setting GPU layers by hand switches llama.cpp\'s automatic fit off; leaving it to --fit lets llama.cpp split each model between VRAM and RAM by itself.',
        'CUDA kernels without native code for Blackwell were compiled on every start: the compile cache now lives on the model volume, so only the first start after an upgrade is slow.',
      ],
    },
    stack: [
      'Talos Linux',
      'Kubernetes',
      'llama.cpp',
      'LiteLLM',
      'Open WebUI',
      'stable-diffusion.cpp',
      'Qwen4-35B-A3B',
      'bge-m3',
      'MCP',
      'SearXNG',
      'CloudNativePG',
      'OpenBao',
      'External Secrets',
      'NVIDIA RTX 5060 Ti',
      'NVIDIA DCGM',
    ],
    media: [
      {
        type: 'image',
        src: '/projects/llm-inference/nvidia-smi.webp',
        alt: 'nvidia-smi output of the RTX 5060 Ti while llama-server generates an answer',
        caption:
          'RTX 5060 Ti during generation: 98 % utilisation, 15 of 16 GB VRAM in use by llama-server, at 44 W.',
      },
      {
        type: 'image',
        src: '/projects/llm-inference/open-webui-chat.webp',
        alt: 'Open WebUI chat where the local model explains the path of a message through the AI stack',
        caption:
          'The local model explains its own path: Open WebUI, the LiteLLM gateway, llama.cpp and the GPU, without leaving the house.',
      },
    ],
    codeExamples: [
      {
        title: 'llama.cpp model presets',
        description:
          'Router-mode presets with the reasoning behind each setting: MoE experts in RAM, KV cache quantisation, context size and measured trade-offs.',
        fileName: 'models.ini',
        language: 'ini',
        sourcePath: 'llm-inference/models.ini',
      },
      {
        title: 'GPU inference Deployment',
        description:
          'Kubernetes Deployment for llama-server on the GPU, with an init container that downloads missing models and a persistent CUDA kernel cache.',
        fileName: 'llama.yaml',
        language: 'yaml',
        sourcePath: 'llm-inference/llama.yaml',
      },
    ],
  },
  {
    slug: 'homelab-platform',
    title: 'Talos Kubernetes Homelab',
    summary:
      'My home platform on an Intel NUC 11 Extreme: a single-node Kubernetes cluster on Talos Linux with an NVIDIA GPU, internal DNS and certificates, secrets management, monitoring and backups. It started as Podman on Rocky Linux, moved to OKD and now runs on Talos.',
    role: 'Owner / DevOps',
    timeline: 'Personal project: 2023 - Ongoing',
    tags: ['Kubernetes', 'Talos Linux', 'GPU', 'Self-hosting', 'Automation'],
    goal: [
      'Run my own tools and AI workloads on infrastructure I fully control and understand.',
      'Treat the homelab like production: declarative configuration, secrets out of Git, monitoring and tested backups.',
      'Keep every service internal and reach it remotely through VPN only.',
    ],
    approach: [
      'Moved from Podman on Rocky Linux to OKD, and then to Talos Linux: an immutable, API-driven OS without SSH or a package manager.',
      'Pinned all versions and render the machine configuration from scripts, with offline validation before every commit.',
      'Kept object storage and the image registry on the NAS, so reinstalling the node loses neither data nor images.',
      'Restored GitLab from the last OKD backup onto the new cluster instead of starting over.',
    ],
    outcome: [
      'Envoy Gateway (Gateway API) and MetalLB for ingress, cert-manager with an internal CA and ExternalDNS that keeps the local DNS server up to date.',
      'OpenBao with External Secrets for every credential, and CloudNativePG for Postgres databases.',
      'kube-prometheus-stack with the NVIDIA DCGM exporter for GPU metrics, plus a Grafana dashboard and alerts for backups.',
      'One RTX 5060 Ti shared through time-slicing between LLM inference and image generation.',
      'Garage S3 storage and a Zot pull-through registry on the Synology NAS.',
    ],
    overview: [
      'Intel NUC 11 Extreme (i7-11700B, 64 GB RAM, RTX 5060 Ti 16 GB) as single Kubernetes node.',
      'Synology DS423+ for S3 object storage, the container registry and backups.',
      'TP-Link Omada network with Technitium as internal DNS.',
    ],
    artifacts: [
      'Photos of the physical server, NAS and network shelf.',
      'Screenshots from the earlier Podman stage: running services, GitLab groups and CPU alert delivery.',
      'Python backup scheduler and CPU alert script from the Podman stage.',
    ],
    stack: [
      'Talos Linux',
      'Kubernetes',
      'Helm',
      'Kustomize',
      'Envoy Gateway',
      'MetalLB',
      'cert-manager',
      'ExternalDNS',
      'OpenBao',
      'External Secrets',
      'CloudNativePG',
      'Prometheus',
      'Grafana',
      'NVIDIA device plugin',
      'Synology NAS',
      'Garage S3',
      'Zot',
      'Technitium DNS',
      'TP-Link Omada',
    ],
    media: [
      {
        type: 'image',
        src: '/projects/homelab/homelab_setup.webp',
        alt: 'Physical homelab setup with Intel NUC and Synology NAS',
        caption: 'Physical homelab setup with the Kubernetes node, NAS and network.',
      },
      {
        type: 'image',
        src: '/projects/homelab/intel_nuc.webp',
        alt: 'Intel NUC homelab server',
        caption: 'Intel NUC 11 Extreme, the single node of the Talos Kubernetes cluster.',
      },
      {
        type: 'image',
        src: '/projects/homelab/network_setup.webp',
        alt: 'TP-Link Omada router and switching setup for the homelab network',
        caption:
          'Network shelf with TP-Link Omada routing and switching, labelled cabling and uplinks.',
      },
      {
        type: 'image',
        src: '/projects/homelab/synology_nas.webp',
        alt: 'Synology NAS used for storage and backups',
        caption: 'Synology NAS with S3 object storage, the container registry and backups.',
      },
      {
        type: 'image',
        src: '/projects/homelab/podman-container-overview.webp',
        alt: 'Cockpit Podman container overview for homelab services',
        caption:
          'Earlier stage: Cockpit Podman overview with service pods such as GitLab, MQTT, Nexus and a wiki.',
      },
      {
        type: 'image',
        src: '/projects/homelab/gitlab-groups-overview.webp',
        alt: 'Self-hosted GitLab groups overview for the home network',
        caption:
          'Self-hosted GitLab with grouped repositories for IoT, software, bots, tools and DevOps.',
      },
      {
        type: 'image',
        src: '/projects/homelab/telegram-cpu-alert.webp',
        alt: 'Telegram CPU threshold alert from the homelab bot',
        caption:
          'Telegram alert from the home bot when CPU usage exceeded the configured threshold.',
      },
    ],
    codeExamples: [
      {
        title: 'Backup scheduler service',
        description:
          'Python backup service from the Podman stage: JSON configs, NFS mount validation, tar.gz archives, retention cleanup and dynamic schedule reloads.',
        fileName: 'backupsystem.py',
        language: 'py',
        sourcePath: 'homelab/backupsystem.py',
      },
      {
        title: 'CPU threshold alert sender',
        description:
          'Python helper that reads CPU usage from /proc/stat, checks a configurable threshold and posts a warning to the internal alert API.',
        fileName: 'cpu-threshold-alert.py',
        language: 'py',
        sourcePath: 'homelab/cpu-threshold-alert.py',
      },
    ],
  },
  {
    slug: 'email-msg-extractor',
    title: 'Email MSG Attachment Extractor',
    summary:
      'A JavaFX desktop tool that extracts attachments from Outlook .MSG files into structured local folders.',
    role: 'Java Desktop Developer',
    timeline: 'Personal project: 2025',
    tags: ['Java', 'JavaFX', 'File Processing'],
    goal: [
      'Help a friend process customer and supplier emails with many attachments.',
      'Replace a PowerShell script that became unreliable on an ARM64 Windows laptop.',
      'Process .MSG files locally without depending on Outlook automation.',
    ],
    contribution: [
      'Built a JavaFX interface with drag-and-drop, file chooser support and Dutch messages.',
      'Parsed .MSG files with the Simple Java Mail Outlook message parser.',
      'Added folder processing, attachment extraction, safe filenames and duplicate handling.',
    ],
    approach: [
      'Mapped the manual workflow: open .MSG files and save attachments one by one.',
      'Kept the scope narrow: choose a work folder, drop or select files and extract attachments.',
      'Validated Java libraries for local .MSG parsing.',
    ],
    outcome: [
      'Desktop utility for extracting true attachments from single .MSG files or folders.',
      'Predictable output folders under a user-selected base directory.',
      'Working Windows version now used on my friend\'s laptop, where the earlier PowerShell script was no longer reliable.',
    ],
    overview: [
      'JavaFX app with drag-and-drop and file chooser input.',
      'Batch-processes .MSG files from selected folders.',
      'Filters true attachments and writes safe, non-overwriting filenames.',
    ],
    artifacts: [
      'JavaFX extraction workflow code example.',
      '.MSG parsing, attachment extraction and filename handling code example.',
      'Settings persistence code example for the selected output folder.',
    ],
    stack: [
      'Java',
      'JavaFX',
      'Simple Java Mail',
      'Outlook MSG Parser',
      'File I/O',
      'Drag and Drop',
    ],
    links: [],
    media: [
      {
        type: 'image',
        src: '/projects/email-extractor/app-window-mac.webp',
        alt: 'Email MSG extractor app window on macOS',
        previewFit: 'contain',
        caption:
          'Screenshot of the Email MSG Attachment Extractor application on macOS, showing the JavaFX interface with drag-and-drop functionality.',
      },
      {
        type: 'image',
        src: '/projects/email-extractor/app-window-windows.webp',
        alt: 'Email MSG extractor app window on Windows',
        caption:
          'Windows version running on my friend\'s laptop, with drag-and-drop input and a selected work folder.',
      },
      {
        type: 'image',
        src: '/projects/email-extractor/app-icon.webp',
        alt: 'Icon of the Email MSG Attachment Extractor JavaFX application',
        caption:
          'Application icon for the Email MSG Attachment Extractor.',
      },
    ],
    codeExamples: [
      {
        title: 'JavaFX extraction workflow',
        description:
          'Main application file with drag-and-drop, MSG parsing and attachment extraction.',
        fileName: 'EmailExtractorApp.java',
        language: 'java',
        sourcePath: 'email-extractor/EmailExtractorApp.java',
      },
      {
        title: 'Settings persistence',
        description:
          'Small settings manager that stores and reloads the selected base output directory.',
        fileName: 'SettingsManager.java',
        language: 'java',
        sourcePath: 'email-extractor/SettingsManager.java',
      },
    ],
  },
  {
    slug: 'pico-door-alarm',
    title: 'Pico Door Alarm',
    summary:
      'A Pico W/H door alarm prototype that evolved from a breadboard proof of concept into a soldered, 3D-printed MicroPython build with local feedback and Telegram alerts through a REST endpoint.',
    role: 'Embedded / Home Automation Developer',
    timeline: 'Personal project: 2024 - 2025',
    tags: ['MicroPython', 'Pico W/H', 'REST', 'IoT'],
    goal: [
      'Detect door activity with a small embedded setup.',
      'Provide local visual and audio feedback for alarm and status states.',
      'Send selected notifications through the Home Telegram Bot REST API endpoint.',
      'Create a more robust physical prototype with soldered electronics and a 3D-printed enclosure.',
    ],
    contribution: [
      'Built the Pico W/H firmware for sensor input, mode handling, LEDs and buzzer feedback.',
      'Implemented WiFi connectivity and REST calls for Telegram alert delivery.',
      'Reworked the hardware from a breadboard setup to a soldered prototype board.',
      'Designed and tested a 3D-printed enclosure for the final mounted prototype.',
    ],
    approach: [
      'Built v1 around September 2024 as a breadboard proof of concept with distance-based detection and Telegram alerts.',
      'Reworked v2 around November 2024 with a magnetic contact sensor and a soldered prototype board.',
      'Moved from CircuitPython to MicroPython after reliability issues with the first WiFi implementation on my Omada network.',
      'Designed the enclosure in FreeCAD around December 2024 and refined the case, wiring and firmware by May 2025.',
    ],
    outcome: [
      'Working door alarm prototype with local LED and buzzer feedback.',
      'Stable WiFi notifications through the Home Telegram Bot REST API endpoint.',
      'Mounted prototype with soldered electronics, separate power board and 3D-printed housing.',
    ],
    overview: [
      'The project combines a Raspberry Pi Pico W/H, MicroPython firmware, a magnetic contact sensor, LEDs, a buzzer and REST-based Telegram notifications.',
      'The build evolved through multiple iterations: breadboard prototype, soldered board, improved power setup and 3D-printed enclosure.',
      'The final version provides both local status feedback and remote alert messages through the Home Telegram Bot.',
    ],
    artifacts: [
      'Public code snippets for mode timing, feedback patterns and rate-limited REST notifications.',
      'Photos showing the evolution from breadboard prototype to soldered board, power board and mounted enclosure.',
      'Telegram message screenshot showing selected alert delivery through the Home Telegram Bot.',
    ],
    customTextSection: {
      title: 'Public demo scope',
      body:
        'The public portfolio intentionally limits the technical detail shown for this alarm project. Full source code, exact wiring, timing values, internal mode logic and the complete operating sequence are not published. The demo focuses on the concept, architecture, build evolution, sanitized code excerpts and selected media, while the full technical explanation is available on request.',
    },
    stack: [
      'Raspberry Pi Pico W/H',
      'MicroPython',
      'CircuitPython',
      'WiFi',
      'REST',
      'Magnetic Switch',
      'LEDs',
      'Buzzer',
      'FreeCAD',
      '3D Printing',
      'Home Telegram Bot',
    ],
    media: [
      {
        type: 'image',
        src: '/projects/home-alarm/board_v1.webp',
        alt: 'First Pico door alarm breadboard prototype',
        caption:
          'First breadboard prototype with Raspberry Pi Pico W/H, buzzer, LEDs and an early distance-sensor setup.',
      },
      {
        type: 'image',
        src: '/projects/home-alarm/board_v2.webp',
        alt: 'Soldered Pico door alarm board with magnetic contact sensor',
        caption:
          'Second prototype on a soldered board, next to the magnetic contact sensor used for door state detection.',
      },
      {
        type: 'image',
        src: '/projects/home-alarm/board_v3_working_prototype_usb.webp',
        alt: 'Working Pico door alarm prototype mounted near a door',
        caption:
          'Working USB-powered prototype mounted near the door, with local buttons, buzzer and LED feedback.',
      },
      {
        type: 'image',
        src: '/projects/home-alarm/board_v3_finalstate_power_tranformator.webp',
        alt: 'Pico door alarm board with separate power supply board',
        caption:
          'Final electronics layout with a separate power board and the Pico control board before enclosure assembly.',
      },
      {
        type: 'image',
        src: '/projects/home-alarm/case_prototype_v3.webp',
        alt: 'FreeCAD model of the Pico door alarm enclosure',
        caption:
          'FreeCAD enclosure design with space for the electronics, ventilation, cable routing and mounting points.',
      },
      {
        type: 'image',
        src: '/projects/home-alarm/v3_case_3dprinting.webp',
        alt: '3D-printed Pico door alarm enclosure on a printer',
        caption:
          '3D-printed enclosure parts during production on a Creality printer.',
      },
      {
        type: 'image',
        src: '/projects/home-alarm/v3_finalstate_working.webp',
        alt: 'Final mounted Pico door alarm with enclosure',
        caption:
          'Final mounted prototype with 3D-printed housing and visible control board beside the magnetic contact sensor.',
      },
      {
        type: 'image',
        src: '/projects/home-alarm/message_telegram_bot.webp',
        alt: 'Telegram messages from the Pico door alarm',
        caption:
          'Telegram alert flow from the Home Telegram Bot, showing selected door alarm and safety-mode messages.',
      },
    ],
    codeExamples: [
      {
        title: 'Mode orchestration excerpt',
        description:
          'Sanitized firmware excerpt showing how alarm, status and feedback modes are coordinated.',
        fileName: 'main.py',
        language: 'py',
        sourcePath: 'home-alarm/main.py',
      },
      {
        title: 'Timed mode helper',
        description:
          'Reusable MicroPython state helper for active and pending modes with tick-based timers.',
        fileName: 'mode.py',
        language: 'py',
        sourcePath: 'home-alarm/mode.py',
      },
      {
        title: 'WiFi and REST client',
        description:
          'Sanitized client code for WiFi connection handling, reconnect checks and rate-limited alert posts.',
        fileName: 'connection.py',
        language: 'py',
        sourcePath: 'home-alarm/connection.py',
      },
    ],
  },
  {
    slug: 'home-telegram-bot',
    title: 'Home Telegram Bot',
    summary:
      'A FastAPI and Telegram bot service running in my homelab on a Raspberry Pi 5 for internal home alerts and simple remote commands.',
    role: 'Python / Home Automation Developer',
    timeline: 'Personal project: 2024',
    tags: ['Python', 'FastAPI', 'Telegram', 'Podman'],
    goal: [
      'Forward internal home automation alerts to Telegram.',
      'Keep the REST API internal while allowing validated bot commands from Telegram.',
      'Use the bot as a base for future log-based alerts and small home services.',
    ],
    contribution: [
      'Built FastAPI endpoints for messages, system messages and media uploads.',
      'Integrated Telegram bot commands and message forwarding.',
      'Added user and chat validation based on configured Telegram users.',
      'Deployed the service on a Raspberry Pi 5 (NetBox) with Podman and systemd Quadlet.',
    ],
    approach: [
      'Started with the door alarm notification use case.',
      'Separated internal REST calls from public Telegram bot interaction.',
      'Kept the service small so other homelab scripts and devices can call it easily.',
    ],
    outcome: [
      'Working notification API used by the door alarm project.',
      'Telegram commands for basic interaction, including retrieving the current home public IP.',
      'Support for text alerts, system messages and photo uploads.',
    ],
    overview: [
      'FastAPI service for internal message and media endpoints.',
      'Telegram bot polling for validated commands.',
      'Runs as a Podman/systemd Quadlet service on a Raspberry Pi 5 inside the homelab.',
    ],
    artifacts: [
      'FastAPI message and media endpoint code example.',
      'Telegram user and chat validation code example.',
      'Async startup code for Telegram polling and Uvicorn.',
    ],
    stack: [
      'Python',
      'FastAPI',
      'python-telegram-bot',
      'Uvicorn',
      'Podman',
      'systemd Quadlet',
      'Raspberry Pi 5',
      'REST',
    ],
    media: [
      {
        type: 'image',
        src: '/projects/home-telegram-bot/telegram-alert.webp',
        alt: 'Telegram alert sent by the Home Telegram Bot',
        caption:
          'Telegram alert generated from the /hi command.',
      },
    ],
    codeExamples: [
      {
        title: 'Message API',
        description:
          'FastAPI endpoints that receive internal messages, system messages and media uploads.',
        fileName: 'message_api.py',
        language: 'py',
        sourcePath: 'home-telegram-bot/message_api.py',
      },
      {
        title: 'Telegram access check',
        description:
          'User and chat validation before Telegram commands are allowed.',
        fileName: 'telegram_access.py',
        language: 'py',
        sourcePath: 'home-telegram-bot/telegram_access.py',
      },
      {
        title: 'Bot and API startup',
        description:
          'Async startup that runs Telegram polling and the Uvicorn webserver in one service.',
        fileName: 'service_startup.py',
        language: 'py',
        sourcePath: 'home-telegram-bot/service_startup.py',
      },
    ],
  },
  {
    slug: 'ar-bowling-game',
    title: 'AR Bowling Game',
    summary:
      'A two-person team project: an AR bowling game built in Unity and wrapped in Flutter, with a Spring backend for users, sessions, scores and notifications. My main work was the Unity gameplay layer, Flutter integration and deployment support.',
    role: 'Unity / Frontend / Deployment Support',
    timeline: 'Team project: 2024',
    tags: ['Unity', 'Flutter', 'Spring Boot', 'AR', 'Docker', 'Team Project'],
    goal: [
      'Build a playable AR bowling prototype for a mobile arcade-style flow.',
      'Run Unity-based AR gameplay inside a Flutter application.',
      'Connect the mobile app, Unity gameplay and backend services into one working prototype.',
      'Make the project testable and demonstrable on real phones.',
    ],
    contribution: [
      'Implemented most of the Unity gameplay layer with AR scene logic and C# scripts.',
      'Wrote integration code to make the Unity game fit into the Flutter app flow.',
      'Contributed to the Flutter frontend together with my teammate.',
      'Helped with Docker and Docker Compose setup for the backend environment.',
      'Hosted the backend temporarily on my homelab with port forwarding for mobile testing and the demo.',
    ],
    teamContext:
      'Team project with one teammate. My teammate mainly handled the backend services and also contributed significantly to the frontend. My focus was on Unity gameplay and scripting, Flutter integration, frontend work and deployment support.',
    approach: [
      'Built the AR bowling scene and gameplay behaviour in Unity.',
      'Used Flutter for login, navigation and app flow around the game.',
      'Packaged the backend with Docker Compose for easier setup.',
    ],
    outcome: [
      'Working AR bowling prototype running Unity gameplay through Flutter.',
      'Playable mobile flow with login, game start and score communication.',
      'Backend environment runnable through Docker Compose.',
    ],
    overview: [
      'Unity AR gameplay with C# scripts.',
      'Flutter wrapper for login, navigation and app flow.',
      'Spring backend for users, sessions, scores and notifications.',
      'Docker-based setup for local testing and temporary homelab deployment.',
    ],
    artifacts: [
      'Frontend and backend repositories.',
      'Unity, Flutter integration and Docker-related commit history.',
      'Screenshot and demo video of the prototype running on a phone.',
    ],
    stack: ['Unity', 'C#', 'Flutter', 'Dart', 'Vuforia', 'Spring Boot', 'Docker', 'Docker Compose'],
    links: [
      {
        label: 'Backend repository',
        href: 'https://github.com/B-Antonis96/BowlingGameBackEnd',
      },
      {
        label: 'Frontend repository',
        href: 'https://github.com/B-Antonis96/BowlingGameFrontEnd',
      },
    ],
    media: [
      {
        type: 'image',
        src: '/projects/ar-game/app-in-action.webp',
        alt: 'AR bowling game app in action',
        caption:
          'Screenshot of the AR bowling application in use, showing the Flutter wrapper with the Unity-based AR gameplay.',
      },
      {
        type: 'image',
        src: '/projects/ar-game/app-in-development.webp',
        alt: 'AR bowling game app in development',
        caption:
          'Screenshot of the AR bowling application in development, showing the Unity editor with the bowling scene and C# scripts for game logic.',
      },
      {
        type: 'video',
        src: '/projects/ar-game/OpnameBowlingGame.mp4',
        alt: 'AR bowling game app in action video',
        caption:
          'Short demo video showing the AR bowling app in action, including Unity gameplay running through the Flutter application.',
      },
    ],
  },
];

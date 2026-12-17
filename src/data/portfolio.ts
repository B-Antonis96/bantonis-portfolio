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

// Type ProfileTimelineItem: Describes the combined study and work trajectory shown in the profile section.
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

// Type EducationItem: Describes education entries with focus, competencies, and optional evidence.
export type EducationItem = {
  slug: string;
  programme: string;
  institution: string;
  period: string;
  focus: string;
  competencies: string[];
  evidence?: ExternalLink;
  technologies?: string[];
};

////////////////////////////
//// HOME CONTENT DATA ///
////////////////////////////

// Block homeContent: Bundles copy and image metadata for the homepage hero, experience, and about sections.
export const homeContent = {
  hero: {
    eyebrow: 'Bachelor Graduation Portfolio',
    title: 'Software Development bachelor student and DevOps Engineer at Imas NV.',
    purpose:
      'This portfolio brings together my internship case study, work experience, education and selected technical projects. Through my work-study trajectory, I combine my Bachelor Software Development with active experience in the IT field as a DevOps Engineer.',
    image: {
      src: '/bryan.webp',
      width: 1169,
      height: 1200,
    },
    primaryCtaLabel: 'View internship',
    primaryCtaHref: '/internship/',
    secondaryCtaLabel: 'View projects',
    secondaryCtaHref: '/projects/',
    profileCtaLabel: 'cat profile.md',
    photoAltSuffix: 'profile photo',
  },
  experience: {
    heading: 'Experience',
    description:
      'A concise overview of my work experience, internship, education, responsibilities and selected deliverables.',
    allExperienceLabel: 'All experience',
  },
  profile: {
    heading: 'Profile',
    intro:
      'My profile sits between software development and operations.',
    image: {
      src: '/avatar.webp',
      width: 630,
      height: 750,
    },
    paragraphs: [
      'Outside work and school, I like spending time on home projects, small tools and programming experiments. My background in DevOps gives me a strong focus on automation, reproducible environments, troubleshooting and operational reliability.',
      'At the same time, my software development studies and internship strengthened my application-level experience. I became more comfortable working in large codebases, analysing existing flows and making changes that fit within an existing architecture.',
    ],
    trajectoryHeading: 'Work & study trajectory',
    trajectory: [
      {
        period: '2019 — 2021',
        title: 'Graduate Programming',
        organisation: 'Thomas More',
        description:
          'Completed a practice-oriented programming programme focused on applied software development, including C#, WPF, ASP.NET, JavaScript, TypeScript, frontend frameworks and databases.',
      },
      {
        period: '2021 — Present',
        title: 'DevOps Engineer',
        organisation: 'Imas NV / Van Genechten Packaging Group',
        description:
          'Work between development and infrastructure on automation, Linux systems, OpenShift, GitLab, Jenkins, Ansible, application environments, documentation and technical support for internal IT teams.',
      },
      {
        period: '2022 — Present',
        title: 'Bachelor Software Development',
        organisation: 'Thomas More',
        description:
          'Following the Bachelor in Applied Computer Science - Software Development through a work-study trajectory while continuing to work as a DevOps Engineer.',
      },
    ] satisfies ProfileTimelineItem[],
    fullExperienceLabel: 'View full experience',
    photoAltSuffix: 'profile photo',
    cv: {
      label: 'Download CV',
      href: '/Bryan-Antonis-CV.pdf',
      downloadName: 'Bryan-Antonis-CV.pdf',
    },
    contactHeading: 'Contact Details',
    socialsHeading: 'Socials',
    skillsHeading: 'Professional Skills',
  },
};

//////////////////////
//// PROFILE DATA ///
//////////////////////

// Block profile: Central personal details reused by components.
export const profile: Profile = {
  name: 'Bryan Antonis',
  role: 'DevOps Engineer / Software Development Student',
  location: 'Belgium',
  email: 'bryan-antonis@hotmail.com',
  github: 'https://github.com/B-Antonis96',
  linkedin: 'https://linkedin.com/in/bryan-antonis',
  tagline:
    'Combining software development, automation, platform work and clear technical documentation.',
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

// Block skills: List of core skills shown as tag chips.
export const skills = [
  'Java / Quarkus / Spring',
  'REST APIs',
  'Maven',
  'Kubernetes / OpenShift',
  'CI/CD',
  'Linux / Networking',
  'IaC (Ansible)',
  'Observability (Grafana)',
  'Python / Scripting',
];

////////////////////////
//// EXPERIENCE DATA ///
////////////////////////

// Block experience: Work experience entries for the experience page and optional previews.
export const experience: ExperienceItem[] = [
  {
    slug: 'devops-engineer-imas',
    company: 'Imas NV / Van Genechten Packaging Group',
    title: 'DevOps Engineer',
    period: '2021 — Present',
    employmentType: 'Work experience',
    sections: [
      {
        label: 'Context',
        listVariant: 'plain',
        items: [
          'Joined Imas NV after completing my Graduate Programming internship in 2021.',
          'Grew into a DevOps role between software development, infrastructure and internal platform support.',
          'Work in the internal IT organisation supporting Van Genechten Packaging Group across application platforms, private cloud and factory-related environments.',
        ],
      },
      {
        label: 'Focus',
        items: [
          'Improve the tools, environments and automation used by development and IT teams.',
          'Support Linux, OpenShift, Kubernetes, CEPH and application environments.',
          'Maintain internal tooling such as GitLab, Jenkins, OpenProject and wiki-based documentation.',
        ],
      },
      {
        label: 'Selected work',
        items: [
          'Automated recurring infrastructure and application tasks with Ansible, scripting and CI/CD tooling.',
          'Contributed to environment automation for Fenics-related servers, virtual machines and container platforms.',
          'Worked on Jenkins pipelines, monitoring setup, recovery support and repeatable handover material.',
          'Supported technical troubleshooting for internal IT colleagues and platform-related issues.',
        ],
      },
      {
        label: 'Technical scope',
        listVariant: 'plain',
        items: [
          'Linux, systemd, OpenShift, Kubernetes, Podman, CEPH, VMware, iDRAC and virtual machines.',
          'Ansible, Bash, PowerShell, Python, Jenkins, Tekton, GitLab and Java/Groovy pipeline logic.',
          'WildFly-based application environments, monitoring agents, SSL certificates and operational documentation.',
        ],
      },
    ],
    technologies: [
      'Linux / systemd',
      'OpenShift / Kubernetes / Podman',
      'CEPH',
      'Ansible',
      'Jenkins / Tekton',
      'GitLab',
      'OpenProject / Wiki',
      'Python / Bash / PowerShell',
      'Java / Groovy / WildFly',
      'SNMP / Elastic Agent / Grafana',
      'VMware / VMs / iDRAC',
    ],
  },
];

///////////////////////
//// EDUCATION DATA ///
///////////////////////

// Block education: Education entries shown under the full experience page.
export const education: EducationItem[] = [
  {
    slug: 'bachelor-software-development',
    programme: 'Bachelor in Applied Computer Science - Software Development',
    institution: 'Thomas More',
    period: '2022 — Present',
    focus:
      'Bachelor programme followed through a work-study trajectory while working as a DevOps Engineer. My DevOps role already required scripting, automation and application-level insight, and the bachelor helped me further develop those skills through software engineering, backend development, Linux, web development and project work.',
    competencies: [
      'Analyse and implement software solutions in existing application environments.',
      'Work with backend communication, REST integration, Java systems and Maven projects.',
      'Strengthen existing DevOps experience with deeper software development, architecture and codebase analysis skills.',
      'Apply knowledge from subjects such as advanced programming, Java web development, Linux, IoT, AI, BI and project work.',
      'Combine study, professional work, documentation and practical project delivery.',
    ],
    technologies: [
      'Java',
      'Java Web',
      'Linux',
      'Advanced Programming',
      'Web Development',
      'Databases / BI',
      'IoT',
      'AI',
    ],
  },
  {
    slug: 'graduate-programming',
    programme: 'Graduate Programming',
    institution: 'Thomas More',
    period: 'Graduated in 2021',
    focus:
      'Practice-oriented programme in applied programming. It formed my foundation in software development and led to my internship and later professional role at Imas NV.',
    competencies: [
      'Built practical applications using C#, WPF, ASP.NET and database concepts.',
      'Worked with web technologies such as JavaScript, TypeScript, React and Angular.',
      'Learned to translate requirements into working software through project-based assignments.',
      'Completed an internship that became the starting point of my professional IT role.',
    ],
    technologies: [
      'C#',
      'WPF',
      'ASP.NET',
      'JavaScript',
      'TypeScript',
      'React',
      'Angular',
      'Databases',
    ],
  },
];

////////////////////
//// PROJECT DATA ///
////////////////////

// Block projects: Project cases that feed the project browser and detail pages.
export const projects: Project[] = [
  {
    slug: "esf-plus-actiemin-realisation-phase",
    title: "ESF+ ActieMIN Power Apps",
    summary: "A team realisation project for ActieMIN, where a broad class team helped move existing Ninox-based workflows towards Microsoft Power Platform. Within this project, my main responsibility was the ESF+ Power Apps track, carried out with three other team members.",
    role: "Power Platform / ESF+ Team Member",
    timeline: "Academic project: 2025 — 2026",
    tags: ["ESF+", "ActieMIN","Power Platform", "SharePoint", "Team Project"],
    goal: [
      "Support the transition from Ninox to Microsoft 365 and Power Platform.",
      "Create practical Power Apps support for stock, product and reservation workflows.",
      "Use SharePoint lists as structured data sources.",
      "Prepare the solution for use by volunteers and administrators."
    ],
    approach: [
      "Mapped the ESF+ process requirements to app screens and data structures.",
      "Divided the work across screens, forms, SharePoint lists, validation, testing and documentation.",
      "Built and tested the app iteratively based on feedback and workflow requirements.",
      "Prepared delivery material for final handover."
    ],
    outcome: [
      "Delivered screens for stock management, product lookup, product creation, stock updates and reservations.",
      "Connected the app to SharePoint lists for operational data.",
      "Configured access for the relevant project roles and users.",
      "Delivered app packages, flow exports, SharePoint material and user/admin documentation."
    ],
    overview: [
      "ActieMIN supports people in need through food distribution and related assistance initiatives.",
      "The project replaced parts of the existing Ninox-based workflow with Microsoft Power Platform components.",
      "The full realisation was handled by a broad class team, with separate groups responsible for different functional areas.",
      "Our ESF+ team focused on the Power Apps implementation for stock, product, reservation and distribution processes."
    ],
    contribution: [
      "Built and validated Power Apps screens.",
      "Worked on SharePoint-backed data handling.",
      "Implemented screen flows, forms and input validation.",
      "Tested user flows and corrected issues during the realisation phase.",
      "Prepared technical and user-facing handover material."
    ],
    teamContext: "This was a broad class-wide project for ActieMIN. My specific responsibility was the ESF+ Power Apps track, carried out with three other team members. Our work translated stock, product, reservation and distribution processes into usable Power Apps components and SharePoint-backed deliverables.",
    artifacts: [
      "Screenshots of stock management, product management and reservation screens.",
      "Power Apps editor screenshots showing screen structure and component tree.",
      "SharePoint lists for product, stock and reservation data.",
      "Power Automate flow exports, app packages and user/admin documentation."
    ],
    stack: ["Microsoft Power Apps", "Microsoft 365", "SharePoint"],
    media: [
      {
        type: "image",
        src: "/projects/actiemin/stock-management-dashboard.webp",
        alt: "Power Apps stock management dashboard for the ActieMIN project",
        caption:
          "Main stock management screen with product search, stock values, action selection, upload support and notes."
      },
      {
        type: "image",
        src: "/projects/actiemin/reservation-screen-editor.webp",
        alt: "Power Apps editor view of the ActieMIN reservation screen",
        caption:
          "Reservation screen in the Power Apps editor with product lookup, reservation controls and the component tree."
      },
      {
        type: "image",
        src: "/projects/actiemin/product-create-form.webp",
        alt: "Power Apps form for creating a new ActieMIN product",
        caption:
          "New product form for product name, promised stock and a supporting note."
      },
      {
        type: "image",
        src: "/projects/actiemin/product-edit-form.webp",
        alt: "Power Apps form for editing an existing ActieMIN product",
        caption:
          "Product edit form with product name, promised stock and active status."
      }
    ]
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
        src: '/projects/email-extractor/app-icon.webp',
        alt: 'Icon of the Email MSG Attachment Extractor JavaFX application',
        caption:
          'Application icon for the Email MSG Attachment Extractor.',
      },
      {
        type: 'image',
        src: '/projects/email-extractor/app-window-mac.webp',
        alt: 'Email MSG extractor app window on macOS',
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
    timeline: 'Personal project: 2024 — 2025',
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
        'The public portfolio intentionally limits the technical detail shown for this alarm project. Full source code, exact wiring, timing values, internal mode logic and the complete operating sequence are not published. The demo focuses on the concept, architecture, build evolution, sanitized code excerpts and selected media, while the full technical explanation can be discussed privately during the jury moment.',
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
      'A school team project: an AR bowling game built in Unity and wrapped in Flutter, with a Spring backend for users, sessions, scores and notifications. My main work was the Unity gameplay layer, Flutter integration and deployment support.',
    role: 'Unity / Frontend / Deployment Support',
    timeline: 'Academic project: 2024',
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
      'Hosted the backend temporarily on my homelab with port forwarding for mobile testing and the school demo.',
    ],
    teamContext:
      'Team project with one fellow student. My teammate mainly handled the backend services and also contributed significantly to the frontend. My focus was on Unity gameplay and scripting, Flutter integration, frontend work and deployment support.',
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
  {
    slug: 'iot-essentials-pico',
    title: 'IoT Essentials Pico Project',
    summary:
      'A school IoT assignment using a Raspberry Pi Pico, CircuitPython, analog input, PWM output, sonar measurement and RGB LED feedback.',
    role: 'Software Development Student',
    timeline: 'Academic project: 2024',
    tags: ['IoT', 'CircuitPython', 'Raspberry Pi Pico', 'Sensors'],
    goal: [
      'Build a breadboard setup with a Raspberry Pi Pico, sensors and LEDs.',
      'Use a potentiometer value to control PWM LED brightness.',
      'Measure distance with a sonar sensor and show ranges through an RGB LED.',
    ],
    contribution: [
      'Wired the Pico, MCP3008, potentiometer, LEDs, RGB LED and HC-SR04 sonar sensor.',
      'Implemented CircuitPython for analog reading, PWM control, blinking, sonar measurement and RGB states.',
      'Documented the circuit, code, tests, photos, video and self-evaluation.',
    ],
    approach: [
      'Translated the hardware requirements into a breadboard circuit and diagram.',
      'Built the software in small parts: potentiometer, PWM, blinking LED, sonar and RGB feedback.',
      'Verified behavior through terminal output, photos and video.',
    ],
    outcome: [
      'Potentiometer input controlled LED brightness through PWM.',
      'Threshold logic triggered a second blinking LED.',
      'Sonar distance ranges were shown through RGB LED colors.',
      'Required assignment criteria were completed and documented.',
    ],
    overview: [
      'Raspberry Pi Pico with MCP3008 for analog input.',
      'PWM white LED, threshold red LED and RGB LED feedback.',
      'HC-SR04 sonar distance measurement.',
    ],
    artifacts: [
      'CircuitPython source code',
      'Electrical and component diagrams',
      'Photos of the breadboard setup',
      'Video demonstration',
      'Written project report',
    ],
    stack: [
      'Raspberry Pi Pico',
      'CircuitPython',
      'Python',
      'MCP3008',
      'HC-SR04',
      'PWM',
      'GPIO',
      'Breadboard',
      'RGB LED',
    ],
    links: [
      {
        label: 'Video demo',
        href: 'https://www.youtube.com/watch?v=zI1wQIAfBWI',
      },
      {
        label: 'Source code',
        href: 'https://gitlab.com/school9650615/individueel-project/-/blob/master/code.py',
      },
    ],
    media: [
      {
        type: 'image',
        src: '/projects/iot-essentials/pico-breadboard.webp',
        alt: 'Raspberry Pi Pico breadboard setup',
        caption: 'Breadboard setup with Raspberry Pi Pico, MCP3008, LEDs, RGB LED, potentiometer, and sonar sensor.',
      },
      {
        type: 'image',
        src: '/projects/iot-essentials/circuit-diagram.webp',
        alt: 'IoT Essentials circuit diagram',
        caption: 'Circuit and component diagram used to document the hardware setup.',
      },
    ],
  },
    {
    slug: 'homelab-platform',
    title: 'Homelab Platform',
    summary:
      'A personal homelab on an Intel NUC for self-hosted tools, backups, local services and infrastructure experiments.',
    role: 'Owner / DevOps',
    timeline: 'Personal project: 2023 — Ongoing',
    tags: ['Podman', 'Linux', 'Self-hosting', 'Automation'],
    goal: [
      'Run self-hosted development tools and test workloads in a local environment.',
      'Keep the setup maintainable with Rocky Linux on bare metal and Podman containers.',
      'Integrate storage, DNS, VLANs and VPN access without exposing services publicly.',
    ],
    contribution: [
      'Set up and maintained an Intel NUC 11 Extreme with Rocky Linux, 64 GB RAM, local storage and an RTX 2060.',
      'Ran services such as GitLab, a wiki, Nexus, Ollama, databases and temporary test apps with Podman.',
      'Automated backups and maintenance with systemd timers, rsync, Bash and Python.',
    ],
    approach: [
      'Used Podman before adding orchestration, because Kubernetes/OKD is not needed for the current workload.',
      'Used macvlan networking for services that need their own local IP.',
      'Kept services internal-only and accessed remotely through VPN.',
    ],
    outcome: [
      'Usable local environment for private tools, AI tests, backups and learning.',
      'Scheduled backups to a Synology DS423+ NAS during the day.',
      'Clear next step toward a single-node OKD setup when the added complexity becomes useful.',
    ],
    overview: [
      'Intel NUC 11 Extreme as the main bare-metal Linux host.',
      'Synology DS423+ as a separate storage and backup target.',
      'TP-Link Omada router and switching layer for the internal network setup.',
    ],
    artifacts: [
      'Photos of the physical server, NAS and network shelf.',
      'Python backup scheduler with JSON configs, retention cleanup, NFS mount checks and dynamic schedule reloads.',
      'Cockpit, GitLab and Telegram screenshots showing running services, project groups and CPU alert delivery.',
      'Python CPU threshold alert script that posts warning messages to the internal homelab alert API.',
      'Internal-only service approach with VPN access instead of public exposure.',
    ],
    stack: [
      'Rocky Linux',
      'Podman',
      'systemd',
      'rsync',
      'Bash',
      'Python',
      'GitLab',
      'Nexus',
      'Ollama',
      'Cockpit',
      'Telegram Bot',
      'macvlan',
      'Synology NAS',
      'TP-Link Omada',
    ],
    media: [
      {
        type: 'image',
        src: '/projects/homelab/homelab_setup.webp',
        alt: 'Physical homelab setup with Intel NUC and Synology NAS',
        caption: 'Physical homelab setup used for local services, experiments, and backups.',
      },
      {
        type: 'image',
        src: '/projects/homelab/intel_nuc.webp',
        alt: 'Intel NUC homelab server',
        caption: 'Intel NUC bare-metal server running Rocky Linux and Podman workloads.',
      },
      {
        type: 'image',
        src: '/projects/homelab/network_setup.webp',
        alt: 'TP-Link Omada router and switching setup for the homelab network',
        caption:
          'Network shelf with TP-Link Omada routing and switching, labelled cabling and uplinks for the local services.',
      },
      {
        type: 'image',
        src: '/projects/homelab/synology_nas.webp',
        alt: 'Synology NAS backup target',
        caption: 'Synology NAS used as a separate backup target for the homelab platform.',
      },
      {
        type: 'image',
        src: '/projects/homelab/podman-container-overview.webp',
        alt: 'Cockpit Podman container overview for homelab services',
        caption:
          'Cockpit Podman overview showing service pods and containers such as GitLab, GPT, MQTT, Nexus and wiki with CPU, memory and running state.',
      },
      {
        type: 'image',
        src: '/projects/homelab/gitlab-groups-overview.webp',
        alt: 'Self-hosted GitLab groups overview for the home network',
        caption:
          'Self-hosted GitLab instance for the home network, with grouped repositories for IoT, games, software, bots, Java, Python, .NET, tools and DevOps.',
      },
      {
        type: 'image',
        src: '/projects/homelab/telegram-cpu-alert.webp',
        alt: 'Telegram CPU threshold alert from the homelab bot',
        caption:
          'Telegram alert from the home assistant bot notifying that homelab CPU usage exceeded the configured threshold.',
      },
    ],
    codeExamples: [
      {
        title: 'Backup scheduler service',
        description:
          'Python backup service using JSON configs, NFS mount validation, tar.gz archives, retention cleanup and dynamic schedule reloads.',
        fileName: 'backupsystem.py',
        language: 'py',
        sourcePath: 'homelab/backupsystem.py',
      },
      {
        title: 'CPU threshold alert sender',
        description:
          'Python helper that reads CPU usage from /proc/stat, checks a configurable threshold and posts a warning to the internal homelab alert API.',
        fileName: 'cpu-threshold-alert.py',
        language: 'py',
        sourcePath: 'homelab/cpu-threshold-alert.py',
      },
    ],
  },
];

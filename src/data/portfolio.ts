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
  planning?: string[];
  results?: string[];
  overview?: string[];
  // Block projectOptionalDetails: Keeps supporting case-study fields available without mandatory rendering.
  contribution?: string[];
  teamContext?: string;
  evidence?: string[];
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
    title: 'Software development portfolio with a DevOps engineering profile.',
    purpose:
      'This portfolio brings together my internship, work experience, education and selected projects. I followed my Bachelor Software Development through a work-study trajectory while working as a DevOps Engineer at Imas NV.',
    image: {
      src: '/bryan.png',
      width: 2116,
      height: 2172,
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
      'I am a Software Development bachelor student and DevOps Engineer at Imas NV.',
    image: {
      src: '/avatar.png',
      width: 750,
      height: 750,
    },
    paragraphs: [
      'I work across application development, automation, Linux infrastructure, CI/CD, observability and technical documentation.',
      'I prefer practical systems that are maintainable, repeatable and easy to hand over. My work-study trajectory connects my DevOps role with my software development education.',
    ],
    trajectoryHeading: 'Work & study trajectory',
    trajectory: [
      {
        period: '2021',
        title: 'Graduate Programming internship',
        organisation: 'Imas NV',
        description:
          'Completed my Graduate Programming internship at Imas NV, which led to a professional role in the same organisation.',
      },
      {
        period: '2021 — Present',
        title: 'DevOps Engineer',
        organisation: 'Imas NV / Van Genechten Packaging Group',
        description:
          'Work in internal IT on automation, Linux systems, application platforms, CI/CD support, monitoring, documentation and handover material.',
      },
      {
        period: '2022 — 2026',
        title: 'Bachelor Software Development',
        organisation: 'Thomas More',
        description:
          'Followed the bachelor through a work-study trajectory while continuing to work as a DevOps Engineer.',
      },
      {
        period: '2025 — 2026',
        title: 'Internship case study',
        organisation: 'Imas NV',
        description:
          'Worked on Fenics ERP modernisation by helping bridge existing WildFly/RMI functionality with REST-based Quarkus services.',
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
    skillsHeading: 'Skills',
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
          'Grew into a DevOps role by working between software development and infrastructure.',
          'Work in the internal IT organisation that supports Van Genechten Packaging Group across private cloud, application platforms and factory-related environments.',
        ],
      },
      {
        label: 'Responsibilities',
        items: [
          'Support and automate private cloud and application environments, including virtual machines, host servers, SSL certificates, deployment support and environment configuration.',
          'Maintain tooling with Ansible, Bash, Python, Jenkins pipelines and systemd services.',
          'Support OpenShift, Kubernetes, CEPH and Linux environments.',
          'Contribute to GitLab administration, documentation, monitoring automation and handover material.',
        ],
      },
      {
        label: 'Key tasks',
        items: [
          'Automated recurring tasks such as scripts, backup services, recovery support, monitoring agents and infrastructure checks.',
          'Worked with Jenkins and Java/Groovy pipeline logic for CI/CD workflows.',
          'Helped automate SNMP and Elastic Agent setup with Ansible.',
          'Supported Smartbox and IoT-related troubleshooting in factory environments.',
        ],
      },
      {
        label: 'Technical scope',
        listVariant: 'plain',
        items: [
          'Worked with Linux servers, OpenShift/Kubernetes hosts, iDRAC, physical server setup, cabling, virtual machines and infrastructure automation.',
          'Used Ansible for configuration, deployment, monitoring setup, service management and repeatable operations.',
          'Supported WildFly-based application environments.',
          'Used scripting and configuration management to make operational work easier to maintain and hand over.',
        ],
      },
    ],
    technologies: [
      'Linux / systemd',
      'OpenShift / Kubernetes / Podman',
      'Ansible',
      'Jenkins / Tekton',
      'GitLab',
      'Python / Bash',
      'Java / Groovy / WildFly',
      'SNMP / Elastic Agent / Grafana',
      'VMs / iDRAC',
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
    period: '2022 — 2026',
    focus:
      'Bachelor programme followed through a work-study trajectory while working as a DevOps Engineer at Imas NV. The programme strengthened my software development background and connected it with professional work in automation, infrastructure, CI/CD and documentation.',
    competencies: [
      'Analyse and implement software solutions in existing application environments.',
      'Work with backend communication, REST integration, Java systems, Maven projects and structured development.',
      'Connect software development with DevOps practices such as CI/CD, Linux, automation, infrastructure support and monitoring.',
      'Combine professional work, long-term study, project documentation and delivery.',
    ],
    technologies: [
      'Java',
      'REST APIs',
      'Maven',
      'Python',
      'CI/CD',
      'Linux',
      'DevOps',
      'Documentation',
    ],
  },
  {
    slug: 'graduate-programming',
    programme: 'Graduate Programming',
    institution: 'Thomas More',
    period: 'Graduated in 2021',
    focus:
      'Initial higher-education programme in programming, completed before starting my professional DevOps role at Imas NV.',
    competencies: [
      'Programming fundamentals and practical software development.',
      'Internship experience that led to a professional role at Imas NV.',
      'Foundation for later work across software development and infrastructure.',
    ],
    technologies: [
      'Programming',
      'Software development',
      'Internship'
    ],
  },
];

////////////////////
//// PROJECT DATA ///
////////////////////

// Block projects: Project cases that feed the project browser and detail pages.
export const projects: Project[] = [
  {
    slug: 'email-msg-extractor',
    title: 'Email MSG Attachment Extractor',
    summary:
      'A JavaFX desktop tool that extracts attachments from Outlook .MSG files into structured local folders.',
    role: 'Java Desktop Developer',
    timeline: 'Personal project',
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
    planning: [
      'Mapped the manual workflow: open .MSG files and save attachments one by one.',
      'Kept the scope narrow: choose a work folder, drop or select files and extract attachments.',
      'Validated Java libraries for local .MSG parsing.',
    ],
    results: [
      'Desktop utility for extracting true attachments from single .MSG files or folders.',
      'Predictable output folders under a user-selected base directory.',
      'More portable than the earlier PowerShell script on the newer Windows setup.',
    ],
    overview: [
      'JavaFX app with drag-and-drop and file chooser input.',
      'Batch-processes .MSG files from selected folders.',
      'Filters true attachments and writes safe, non-overwriting filenames.',
    ],
    evidence: [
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
        src: '/projects/email-extractor/app-icon.png',
        alt: 'Icon of the Email MSG Attachment Extractor JavaFX application',
        caption:
          'Icon for the Email MSG Attachment Extractor on macOS.',
      },
      {
        type: 'image',
        src: '/projects/email-extractor/app-window-mac.png',
        alt: 'Email MSG extractor app window on macOS',
        caption:
          'Screenshot of the Email MSG Attachment Extractor application on macOS, showing the JavaFX interface with drag-and-drop functionality.',
      }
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
    slug: 'ar-bowling-game',
    title: 'AR Bowling Game',
    summary:
      'A school team project: an AR bowling game in Unity, wrapped in Flutter, with a Spring backend for users, game sessions, scores and notifications.',
    role: 'Backend / Integration Developer',
    timeline: 'Academic project',
    tags: ['Unity', 'Flutter', 'Spring Boot', 'AR'],
    goal: [
      'Build a playable AR bowling prototype for an arcade-style flow.',
      'Connect Unity gameplay to a Flutter wrapper for login and app navigation.',
      'Store user, session and score data through Spring backend services.',
    ],
    contribution: [
      'Fixed backend integration and configuration issues around gateway routing, user/game endpoints, MongoDB configuration and Docker setup.',
      'Worked on Flutter-Unity communication, including data passed back from Unity to the Flutter wrapper.',
      'Helped stabilize the app during final testing by connecting the frontend, game layer and backend APIs.',
    ],
    teamContext:
      'Team project with one fellow student. My focus was integration work: backend fixes, deployment/configuration support and the Flutter-Unity connection.',
    planning: [
      'Split the work into a Flutter/Unity frontend and Spring backend services.',
      'Used Unity and C# for gameplay, with Flutter handling the arcade-style app flow.',
      'Placed user, game data and notification services behind a Spring Cloud Gateway.',
    ],
    results: [
      'Working AR bowling prototype running Unity gameplay through the Flutter app.',
      'Backend services for users, sessions, scores and notifications.',
      'Practical experience integrating mobile, game and backend parts in a small team.',
    ],
    overview: [
      'Unity AR gameplay with C# scripts.',
      'Flutter wrapper for user flow.',
      'Spring backend with API gateway, MySQL and MongoDB.',
    ],
    evidence: [
      'Frontend and backend repositories.',
      'Commit history for integration, configuration and Flutter-Unity work.',
      'Screenshot and demo video of the prototype.',
    ],
    stack: [
      'Unity',
      'C#',
      'Flutter',
      'Dart',
      'Vuforia',
      'Spring Boot',
      'Spring Cloud Gateway',
      'MySQL',
      'MongoDB',
      'Docker',
      'GitHub Actions',
    ],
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
        src: '/projects/ar-game/app-in-action.png',
        alt: 'AR bowling game app in action',
        caption:
          'Screenshot of the AR bowling application in use, showing the Flutter wrapper with the Unity-based AR gameplay.',
      },
      {
        type: 'image',
        src: '/projects/ar-game/app-in-development.png',
        alt: 'AR bowling game app in development',
        caption:
          'Screenshot of the AR bowling application in development, showing Unity game studio with the bowling game scene and C# scripts for game logic.',
      },
      {
        type: 'video',
        src: '/projects/ar-game/OpnameBowlingGame.mp4',
        alt: 'AR bowling game app in action video',
        caption:
          'Short demo video showing the AR bowling app in action, including the Unity gameplay running through the Flutter application.',
      },
    ],
  },
    {
    slug: 'pico-door-alarm',
    title: 'Pico Door Alarm',
    summary:
      'A working Pico 2 W door alarm with a magnetic switch, LED states, buzzer modes and Telegram notifications.',
    role: 'Embedded / Home Automation Developer',
    timeline: 'Personal project',
    tags: ['MicroPython', 'Pico 2 W', 'REST', 'IoT'],
    goal: [
      'Detect front door activity with a magnetic switch.',
      'Give local feedback through LEDs and a buzzer.',
      'Send alarm and safety messages through the Home Telegram Bot.',
    ],
    contribution: [
      'Built the Pico 2 W control logic for door detection, buttons, LEDs and buzzer behavior.',
      'Implemented sleep, silent, safety and alarm modes.',
      'Connected the alarm to my internal notification API over WiFi.',
    ],
    planning: [
      'Used a safety button for a 20-second no-detection window.',
      'Kept silent mode separate from sleep mode so alerts can continue without buzzer sound.',
      'Used LED states to show whether the alarm is active, safe, sleeping or triggered.',
    ],
    results: [
      'Working front door alarm with stable WiFi notifications.',
      'Safety mode can silence or temporarily disable active detection.',
      'Clear physical status feedback without needing to open an app.',
    ],
    overview: [
      'Pico 2 W with WiFi and REST calls.',
      'Magnetic switch, four buttons, three LEDs and buzzer.',
      'Green for status, blue for safety and red for alarm.',
    ],
    evidence: [
      'Implemented main control loop for door detection, modes, LEDs, buzzer and notifications.',
      'Connected the device to the Home Telegram Bot through an internal REST notification flow.',
    ],
    stack: [
      'Raspberry Pi Pico 2 W',
      'MicroPython',
      'WiFi',
      'REST',
      'Magnetic Switch',
      'LEDs',
      'Buzzer',
      'Home Telegram Bot',
    ],
  },
  {
    slug: 'home-telegram-bot',
    title: 'Home Telegram Bot',
    summary:
      'A FastAPI and Telegram bot service on a Raspberry Pi 5 for internal home alerts and simple remote commands.',
    role: 'Python / Home Automation Developer',
    timeline: 'Personal project',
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
      'Deployed the service on a Raspberry Pi 5 with Podman and systemd Quadlet.',
    ],
    planning: [
      'Started with the door alarm notification use case.',
      'Separated internal REST calls from public Telegram bot interaction.',
      'Kept the service small so other scripts and devices can call it easily.',
    ],
    results: [
      'Working notification API used by the door alarm project.',
      'Telegram commands for basic interaction, including retrieving the current home public IP.',
      'Support for text alerts, system messages and photo uploads.',
    ],
    overview: [
      'FastAPI service for internal message and media endpoints.',
      'Telegram bot polling for validated commands.',
      'Runs as a Podman/systemd Quadlet service on a Raspberry Pi 5.',
    ],
    evidence: [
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
        src: '/projects/home-telegram-bot/telegram-alert.png',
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
    slug: 'iot-essentials-pico',
    title: 'IoT Essentials Pico Project',
    summary:
      'A school IoT assignment using a Raspberry Pi Pico, CircuitPython, analog input, PWM output, sonar measurement and RGB LED feedback.',
    role: 'Software Development Student',
    timeline: 'Academic year 2023 — 2024',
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
    planning: [
      'Translated the hardware requirements into a breadboard circuit and diagram.',
      'Built the software in small parts: potentiometer, PWM, blinking LED, sonar and RGB feedback.',
      'Verified behavior through terminal output, photos and video.',
    ],
    results: [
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
    evidence: [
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
        src: '/projects/iot-essentials/pico-breadboard.png',
        alt: 'Raspberry Pi Pico breadboard setup',
        caption: 'Breadboard setup with Raspberry Pi Pico, MCP3008, LEDs, RGB LED, potentiometer, and sonar sensor.',
      },
      {
        type: 'image',
        src: '/projects/iot-essentials/circuit-diagram.png',
        alt: 'IoT Essentials circuit diagram',
        caption: 'Circuit and component diagram used to document the hardware setup.',
      },
    ],
  },
  {
    slug: "esf-plus-actiemin-realisation-phase",
    title: "ESF+ ActieMIN Power Apps",
    summary:
      "A team realisation project for an ESF+ context, building Power Apps support for stock management, reservations and related workflows.",
    role: "Team Member",
    timeline: "Academic year 2025 — 2026",
    tags: ["ESF+", "Power Apps", "Power Platform", "SharePoint", "Team Project"],
    goal: [
      "Translate process needs into simple digital support for stock and reservations.",
      "Support volunteers and administrators with a low-code tool.",
      "Keep the app understandable for non-technical users."
    ],
    planning: [
      "Split work across Power Apps screens, data handling, access and documentation.",
      "Built and tested screens iteratively based on project needs.",
      "Prepared app packages, flow exports and documentation for delivery."
    ],
    results: [
      "Delivered Power Apps screens for stock management, product lookup, stock updates and reservations.",
      "Configured shared access for project roles and users.",
      "Delivered supporting material through SharePoint."
    ],
    overview: [
      "The project supported an ESF+ initiative linked to food distribution and assistance for people in need.",
      "Power Apps was used to support workflows without building a custom app from scratch.",
      "The realisation phase translated the process design into usable screens and handover material."
    ],
    contribution: [
      "Helped build and validate Power Apps screens for stock and reservation flows.",
      "Supported access setup and sharing of the applications with the correct groups.",
      "Helped prepare SharePoint deliverables such as app packages, flow exports and documentation."
    ],
    teamContext:
      "Team project during the ESF+ realisation phase. The team translated the process design into working Power Apps components and handover material.",
    evidence: [
      "Screenshots of stock management, product management and reservation screens.",
      "Power Apps editor screenshot showing the reservation screen structure.",
      "Delivered administrator and user documentation."
    ],
    stack: [
      "Microsoft Power Apps",
      "Microsoft Power Platform",
      "Power Automate",
      "SharePoint",
      "Microsoft 365"
    ],
    media: [
      {
        type: "image",
        src: "/projects/actiemin/stock-management-dashboard.png",
        alt: "Power Apps stock management dashboard for the ActieMin project",
        caption:
          "Main stock management screen with product search, stock values, action selection, upload support and notes."
      },
      {
        type: "image",
        src: "/projects/actiemin/reservation-screen-editor.png",
        alt: "Power Apps editor view of the ActieMin reservation screen",
        caption:
          "Reservation screen in the Power Apps editor with product lookup, reservation controls and the component tree."
      },
      {
        type: "image",
        src: "/projects/actiemin/product-create-form.png",
        alt: "Power Apps form for creating a new ActieMin product",
        caption:
          "New product form for product name, promised stock and a supporting note."
      },
      {
        type: "image",
        src: "/projects/actiemin/product-edit-form.png",
        alt: "Power Apps form for editing an existing ActieMin product",
        caption:
          "Product edit form with product name, promised stock and active status."
      },
      {
        type: "image",
        src: "/projects/actiemin/stock-action-selector.png",
        alt: "Power Apps dropdown with ActieMin stock action choices",
        caption:
          "Stock action selector with delivery, transfer and correction options."
      }
    ]
  },
  {
    slug: 'homelab-platform',
    title: 'Homelab Platform',
    summary:
      'A personal homelab on an Intel NUC for self-hosted tools, backups, local services and infrastructure experiments.',
    role: 'Owner / DevOps',
    timeline: 'Ongoing',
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
    planning: [
      'Used Podman before adding orchestration, because Kubernetes/OKD is not needed for the current workload.',
      'Used macvlan networking for services that need their own local IP.',
      'Kept services internal-only and accessed remotely through VPN.',
    ],
    results: [
      'Usable local environment for private tools, AI tests, backups and learning.',
      'Scheduled backups to a Synology DS423+ NAS during the day.',
      'Clear next step toward a single-node OKD setup when the added complexity becomes useful.',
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
      'macvlan',
      'Synology NAS',
    ],
    media: [
      {
        type: 'image',
        src: '/projects/homelab/homelab_setup.png',
        alt: 'Physical homelab setup with Intel NUC and Synology NAS',
        caption: 'Physical homelab setup used for local services, experiments, and backups.',
      },
      {
        type: 'image',
        src: '/projects/homelab/intel_nuc.png',
        alt: 'Intel NUC homelab server',
        caption: 'Intel NUC bare-metal server running Rocky Linux and Podman workloads.',
      },
      {
        type: 'image',
        src: '/projects/homelab/synology_nas.png',
        alt: 'Synology NAS backup target',
        caption: 'Synology NAS used as a separate backup target for the homelab platform.',
      },
    ],
  },
];

export const siteMetadata = {
  title: 'Bryan Antonis',
  description: 'DevOps Engineer Portfolio',
  socialImagePath: '/avatar.png'
};

export const layoutContent = {
  skipToContentLabel: 'Skip to content'
};

export const navigationContent = {
  brandLabel: 'Portfolio: <Bantonis/>',
  links: [
    { href: '/', label: 'Home' },
    { href: '/#about', label: 'About' },
    { href: '/experience', label: 'Experience' },
    { href: '/projects', label: 'Projects' },
    { href: '/internship', label: 'Internship' }
  ],
};

export const themeToggleContent = {
  ariaLabel: 'Toggle theme',
  lightLabel: '☀️ Light',
  darkLabel: '🌙 Dark'
};

export const cookieNoticeContent = {
  title: 'Quick note:',
  body:
    'No tracking cookies are used on this site. This banner is just here to satisfy legal requirements and to let you know that I care about your privacy.',
  dismissLabel: 'Dismiss'
};

export const footerContent = {
  builtWithLabel: 'Built with Next.js + React-Bootstrap'
};

export const projectsBrowserContent = {
  defaultHeading: 'Achievements & Projects',
  defaultSubheading: 'A selection of work, achievements, and technical case studies.',
  viewDetailsLabel: 'View details',
  contextLabel: 'Context',
  eyebrow: 'Selected technical work',
  cardCommandTemplate: 'projects / {slug}',
  stackLabel: 'Stack',
  focusAreas: [
    {
      label: 'Software Projects',
      description: 'Implemented systems, automation, and platform-oriented case studies.'
    },
    {
      label: 'Internship Support Work',
      description: 'Operational support, migration preparation, and reviewer-safe delivery evidence.'
    },
    {
      label: 'Technical Evidence',
      description: 'Clear summaries, contribution notes, stack details, and supporting documents.'
    }
  ]
};

export const documentListContent = {
  openDocumentLabel: 'Open document'
};

export const pageContent = {
  experience: {
    metadataTitle: 'Experience — Bryan Antonis',
    metadataDescription: 'A concise overview of work experience, roles, and deliveries.',
    heading: 'Experience',
    subheading: 'Roles, responsibilities, and work deliveries presented in a concise format.',
    backHomeLabel: 'Back to home',
    eyebrow: 'Professional profile',
    cardCommandTemplate: 'experience / {slug}',
    educationHeading: 'Education',
    educationSubheading:
      'Bachelor Software Development background connected to a DevOps-oriented technical profile.',
    educationCommandTemplate: 'education / {slug}',
    sectionLabels: {
      focus: 'Focus',
      competencies: 'Relevant competencies',
      stack: 'Technology stack'
    },
    focusAreas: [
      {
        label: 'Software Development',
        description: 'Structured solutions, maintainable implementation, and bachelor-level engineering practice.'
      },
      {
        label: 'DevOps Engineering',
        description: 'Automation, observability, repeatable infrastructure, and operational reliability.'
      },
      {
        label: 'Delivery & Documentation',
        description: 'Clear handover material, validation steps, and evidence-focused technical communication.'
      }
    ]
  },
  projects: {
    metadataTitle: 'Projects — Bryan Antonis',
    metadataDescription: 'Project case studies, media, and outcomes.',
    heading: 'Achievements & Projects',
    subheading: 'Browse project case studies and selected technical work.',
    backHomeLabel: 'Back to home'
  },
  projectDetail: {
    backToProjectsLabel: 'Back to projects',
    eyebrow: 'Project detail',
    linksEmptyState: 'External links are not published for this project yet.',
    documentsEmptyState: 'No supporting documents are published for this project yet.',
    focusCardLabels: {
      role: 'Role',
      timeline: 'Timeline',
      focus: 'Focus'
    },
    sidebarLabel: 'Project supporting details',
    commandTemplates: {
      context: 'projects / {slug} / context',
      contribution: 'projects / {slug} / contribution',
      teamContext: 'projects / {slug} / team context',
      approach: 'projects / {slug} / approach',
      results: 'projects / {slug} / results',
      evidence: 'projects / {slug} / evidence',
      media: 'projects / {slug} / media',
      systemOverview: 'projects / {slug} / system',
      stack: 'projects / {slug} / stack',
      documents: 'projects / {slug} / documents',
      links: 'projects / {slug} / links'
    },
    sectionLabels: {
      context: 'Context',
      contribution: 'My Contribution',
      teamContext: 'Team Context',
      approach: 'Approach',
      results: 'Results',
      evidence: 'Evidence',
      media: 'Media',
      systemOverview: 'System Overview',
      stack: 'Tech Stack',
      documents: 'Documents',
      links: 'Links'
    },
  },
};

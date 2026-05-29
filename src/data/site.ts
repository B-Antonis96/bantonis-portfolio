export const siteMetadata = {
  title: 'Bryan Antonis — Portfolio',
  description: 'DevOps Engineer Portfolio',
  socialImagePath: '/avatar.png',
};

export const layoutContent = {
  skipToContentLabel: 'Skip to content',
};

export const navigationContent = {
  brandLabel: '<Portfolio/>',
  links: [
    { href: '/', label: 'Home' },
    { href: '/#experience', label: 'Experience' },
    { href: '/#about', label: 'About' },
    { href: '/#contact', label: 'Contact' },
    { href: '/projects', label: 'Projects' },
    { href: '/internship', label: 'Internship' },
  ],
};

export const themeToggleContent = {
  ariaLabel: 'Toggle theme',
  lightLabel: '☀️ Light',
  darkLabel: '🌙 Dark',
};

export const cookieNoticeContent = {
  title: 'Quick note:',
  body:
    'No tracking cookies are used on this site. This banner is just here to satisfy legal requirements and to let you know that I care about your privacy.',
  dismissLabel: 'Dismiss',
};

export const footerContent = {
  builtWithLabel: 'Built with Next.js + React-Bootstrap',
};

export const projectsBrowserContent = {
  defaultHeading: 'Projects',
  defaultSubheading: 'A selection of work and experiments.',
  searchPlaceholder: 'Search projects...',
  allTagsLabel: 'All tags',
  viewDetailsLabel: 'View details',
};

export const pageContent = {
  home: {
    featuredProjects: {
      allProjectsLabel: 'All projects',
    },
  },
  projects: {
    metadataTitle: 'Projects — Bryan Antonis',
    metadataDescription: 'Project case studies, media, and outcomes.',
    heading: 'All Projects',
    subheading: 'Browse every case study and experiment.',
    backHomeLabel: 'Back to home',
  },
  projectDetail: {
    backToProjectsLabel: 'Back to projects',
    linksEmptyState: 'External links are not published for this project yet.',
    sectionLabels: {
      context: 'Context',
      goals: 'Goals',
      approach: 'Approach',
      results: 'Results',
      risks: 'Risks & Mitigations',
      media: 'Media',
      systemOverview: 'System Overview',
      stack: 'Tech Stack',
      highlights: 'Key Highlights',
      links: 'Links',
    },
  },
};

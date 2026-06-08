////////////////////////
//// SITE METADATA ///
////////////////////////

// Block siteMetadata: Base details for browser metadata and social previews.
export const siteMetadata = {
  title: 'Bryan Antonis',
  description: 'Bachelor Portfolio',
  socialImagePath: '/avatar.webp'
};

////////////////////////
//// LAYOUT CONTENT ///
////////////////////////

// Block layoutContent: Text for global layout elements such as the skip link.
export const layoutContent = {
  skipToContentLabel: 'Skip to content'
};

////////////////////////////
//// NAVIGATION CONTENT ///
////////////////////////////

// Block navigationContent: Defines the brand label and main links for site navigation.
export const navigationContent = {
  brandLabel: 'Portfolio: <Bantonis/>',
  links: [
    { href: '/', label: 'Home' },
    { href: '/#profile', label: 'Profile' },
    { href: '/internship/', label: 'Internship' },
    { href: '/projects/', label: 'Projects' }
  ],
};

///////////////////////////////
//// THEME TOGGLE CONTENT ///
///////////////////////////////

// Block themeToggleContent: Labels and accessible name for the theme button.
export const themeToggleContent = {
  ariaLabel: 'Toggle theme',
  lightLabel: '☀️ Light',
  darkLabel: '🌙 Dark'
};

///////////////////////////////
//// COOKIE NOTICE CONTENT ///
///////////////////////////////

// Block cookieNoticeContent: Copy for the privacy and cookie information at the bottom of the page.
export const cookieNoticeContent = {
  title: 'Quick note:',
  body:
    'No tracking cookies are used on this site. This banner is just here to satisfy legal requirements and to let you know that I care about your privacy.',
  dismissLabel: 'Dismiss'
};

//////////////////////
//// FOOTER CONTENT ///
//////////////////////

// Block footerContent: Short footer copy shown next to the year.
export const footerContent = {
  builtWithLabel: 'Built with Next.js + React-Bootstrap + AI assistance for styling and insight'
};

/////////////////////////////////
//// PROJECT BROWSER CONTENT ///
/////////////////////////////////

// Block projectsBrowserContent: Labels and templates for project list cards.
export const projectsBrowserContent = {
  defaultHeading: 'Selected Projects',
  viewDetailsLabel: 'View details',
  goalLabel: 'Goal',
  planningLabel: 'Approach',
  resultsLabel: 'Outcome',
  overviewLabel: 'What it includes',
  roleLabel: 'Role',
  timelineLabel: 'Timeline',
  mediaLabel: 'Media',
  noMediaLabel: 'No media',
  cardCommandTemplate: 'projects / {slug}'
};

////////////////////////////
//// DOCUMENT LIST CONTENT ///
////////////////////////////

// Block documentListContent: Labels for document actions in document cards.
export const documentListContent = {
  openDocumentLabel: 'Open document'
};

//////////////////////
//// PAGE CONTENT ///
//////////////////////

// Block pageContent: Page-specific metadata, labels, and section titles.
export const pageContent = {
  experience: {
    metadataTitle: 'Experience — Bryan Antonis',
    metadataDescription: 'A concise overview of work experience, roles, and deliveries.',
    heading: 'Experience',
    backHomeLabel: 'Back to profile',
    educationHeading: 'Education',
    educationSubheading:
      'Bachelor Software Development background connected to a DevOps-oriented technical profile.',
    sectionLabels: {
      focus: 'Focus',
      competencies: 'Relevant competencies',
      stack: 'Technology stack'
    }
  },
  projects: {
    metadataTitle: 'Projects — Bryan Antonis',
    metadataDescription: 'Selected projects with context, media, and outcomes.',
    heading: 'Selected Projects',
    backHomeLabel: 'Back to home'
  },
  projectDetail: {
    backToProjectsLabel: 'Back to projects',
    sidebarLabel: 'Project supporting details',
    openMediaLabel: 'Open media fullscreen',
    previousMediaLabel: 'Previous media',
    nextMediaLabel: 'Next media',
    closeMediaLabel: 'Close media preview',
    copyCodeLabel: 'Copy code',
    copiedCodeLabel: 'Copied',
    sectionLabels: {
      summary: 'Summary',
      goal: 'Goal',
      planning: 'Approach',
      results: 'Outcome',
      overview: 'What it includes',
      contribution: 'My contribution',
      teamContext: 'Team context',
      evidence: 'Artifacts',
      codeExamples: 'Code examples/ Source Code',
      stack: 'Technology stack',
      tags: 'Tags',
      documents: 'Documents',
      media: 'Preview'
    },
  },
};

////////////////////////
//// SITE METADATA ///
////////////////////////

// Block siteMetadata: Base details for browser metadata and social previews.
export const siteMetadata = {
  title: 'Bryan Antonis',
  description:
    'DevOps engineer since 2021, building Kubernetes platforms and running self-hosted LLM inference on my own hardware.',
  siteUrl: 'https://bryanantonis.com',
  socialImagePath: '/og-avatar.jpg'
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
// The prefix is hidden on narrow screens so the brand and menu button share one line.
export const navigationContent = {
  brandPrefix: 'Portfolio: ',
  brandName: '<Bantonis/>',
  links: [
    { href: '/', label: 'Home' },
    { href: '/#profile', label: 'Profile' },
    { href: '/experience/', label: 'Experience' },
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
  featuredHeading: 'Featured projects',
  allProjectsLabel: 'All projects',
  viewDetailsLabel: 'View details',
  roleLabel: 'Role',
  timelineLabel: 'Timeline',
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
    metadataTitle: 'Experience - Bryan Antonis',
    metadataDescription: 'Work experience, technical scope and education of Bryan Antonis, DevOps engineer.',
    heading: 'Experience',
    backHomeLabel: 'Back to profile',
    educationHeading: 'Education',
    sectionLabels: {
      focus: 'Focus',
      competencies: 'Relevant competencies',
      stack: 'Technology stack'
    }
  },
  projects: {
    metadataTitle: 'Projects - Bryan Antonis',
    metadataDescription: 'Platform, automation and self-hosted AI projects by Bryan Antonis.',
    heading: 'Projects',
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
      approach: 'Approach',
      outcome: 'Outcome',
      overview: 'Overview',
      contribution: 'My contribution',
      teamContext: 'Team context',
      artifacts: 'Artifacts',
      codeExamples: 'Code examples',
      stack: 'Technology stack',
      tags: 'Tags',
      documents: 'Documents',
      media: 'Preview'
    },
  },
};

//////////////////////////
//// NOT FOUND CONTENT ///
//////////////////////////

// Block notFoundContent: Copy for the 404 page, written as terminal output.
export const notFoundContent = {
  metadataTitle: 'Page not found | Bryan Antonis',
  command: 'cd',
  message: 'No such file or directory',
  heading: 'This page does not exist (anymore).',
  body: 'The link may be outdated or mistyped. Everything that is still here can be reached from the pages below.',
  homeLabel: 'Home',
  projectsLabel: 'Projects',
};

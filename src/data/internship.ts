import type { DocumentLink } from '@/data/portfolio';

//////////////////////////////
//// INTERNSHIP DATA TYPES ///
//////////////////////////////

// Type InternshipSection: Describes an internship panel with a command line and optional content.
export type InternshipSection = {
  title: string;
  command: string;
  body?: string;
  items?: string[];
};

// Type InternshipCaseStudy: Bundles all internship content, labels, and documents for the internship page.
export type InternshipCaseStudy = {
  slug: string;
  title: string;
  summary: string;
  metadataTitle: string;
  metadataDescription: string;
  company: string;
  role: string;
  period: string;
  focus: string[];
  eyebrow: string;
  focusKicker: string;
  commands: {
    overview: string;
    context: string;
    contribution: string;
    approach: string;
    learning: string;
    documents: string;
  };
  overview: string;
  context: string[];
  contribution: string[];
  approach: string[];
  learning: string[];
  documents: DocumentLink[];
  sections: InternshipSection[];
  navigation: {
    backHomeLabel: string;
  };
  sectionLabels: {
    overview: string;
    context: string;
    contribution: string;
    approach: string;
    learning: string;
    documents: string;
  };
};

///////////////////////////////
//// INTERNSHIP CASE STUDY ///
///////////////////////////////

// Block internshipCaseStudy: Central source for the internship case study and all related page copy.
export const internshipCaseStudy: InternshipCaseStudy = {
  slug: 'internship',

  title: 'Modernisering Fenics ERP',

  summary:
    'A concise case study of my internship at Imas NV, focused on connecting existing RMI-based Fenics functionality to REST-based Quarkus services through a temporary WildFly transition layer.',

  metadataTitle: 'Internship — Modernisering Fenics ERP — Bryan Antonis',

  metadataDescription:
    'Internship case study about the Fenics ERP modernisation, RMI-to-REST migration, WildFly-to-Quarkus integration, validation and supporting documentation.',

  company: 'Imas NV / Van Genechten Packaging Group',

  role: 'Software Development Intern',

  period: '2025 — 2026',

  focus: [
    'RMI to REST',
    'WildFly to Quarkus',
    'Legacy modernisation',
    'Validation',
  ],

  eyebrow: 'Bachelor internship case study',

  focusKicker: 'Technical focus',

  commands: {
    overview: 'internship / overview',
    context: 'internship / context',
    contribution: 'internship / contribution',
    approach: 'internship / approach',
    learning: 'internship / reflection',
    documents: 'internship / documents',
  },

  overview:
    'During my internship, I contributed to the phased modernisation of Fenics, an internally developed ERP system. The existing Swing client continued to communicate with the WildFly backend through RMI, while selected backend functionality was redirected to REST-based Quarkus services.',

  context: [
    'Fenics is a long-standing Java EE ERP application with a Swing client, WildFly backend and RMI-based communication.',
    'The organisation is moving towards REST-based Quarkus services and a more cloud-oriented architecture.',
    'A phased transition was required because the existing Swing client still had to remain operational.',
  ],

  contribution: [
    'Analysed existing RMI methods, management beans, object structures and backend flows.',
    'Adapted WildFly management beans so selected calls could be forwarded to Quarkus REST services.',
    'Applied the migration approach within Masterdata and RawMaterials based on the existing HR reference.',
    'Documented recurring migration patterns, technical issues and practical guidelines for future developers.',
  ],

  approach: [
    'Started from the already migrated HR module to understand the reusable migration pattern.',
    'Mapped existing Swing/RMI functionality to matching Quarkus services or required REST adjustments.',
    'Kept existing client-facing methods available while changing the internal backend handling.',
    'Validated the full flow from Swing client to RMI, WildFly, REST, Quarkus and response handling.',
  ],

  learning: [
    'I gained deeper experience in application development within a large, historically grown Java enterprise system.',
    'I learned to analyse technical flows across multiple layers instead of focusing only on isolated errors.',
    'I improved my understanding of phased modernisation, where legacy systems and new services temporarily coexist.',
    'The Podman-related work allowed me to combine my DevOps background with the needs of application developers.',
  ],

  documents: [
    {
      title: 'Project Plan',
      description:
        'Planning document describing the internship context, objectives, scope and project follow-up.',
      format: 'PDF',
      required: true,
      available: false,
      openInNewTab: true,
    },
    {
      title: 'Realization / Thesis',
      description:
        'Realization document describing the migration pattern, implementation, validation and results.',
      format: 'PDF',
      required: true,
      available: false,
      openInNewTab: true,
    },
    {
      title: 'Reflection',
      description:
        'Reflection document describing the technical outcomes, personal growth and lessons learned.',
      format: 'PDF',
      required: true,
      available: false,
      openInNewTab: true,
    },
  ],

  navigation: {
    backHomeLabel: 'Back to home',
  },

  sectionLabels: {
    overview: 'Overview',
    context: 'Technical Context',
    contribution: 'My Contribution',
    approach: 'Approach',
    learning: 'Reflection & Learning',
    documents: 'Documents',
  },

  sections: [
    {
      title: 'Assignment',
      command: 'internship / assignment',
      body:
        'The assignment focused on supporting the modernisation of Fenics by extending the temporary transition architecture between the existing Swing/RMI environment and the new REST-based Quarkus services.',
    },
    {
      title: 'Results',
      command: 'internship / results',
      items: [
        'Reusable migration pattern for forwarding RMI calls from WildFly management beans to Quarkus REST services.',
        'Applied migration work within the Masterdata and RawMaterials modules.',
        'Solutions and guidelines for Java 8 / Java 17 compatibility, request objects, JSON serialisation and error handling.',
        'Supporting Podman setup for more consistent local Quarkus development and validation.',
      ],
    },
  ],
};

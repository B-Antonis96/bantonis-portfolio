import Link from 'next/link';

import Experience from '@/components/pages/Experience';
import SitePageShell from '@/components/SitePageShell';
import { pageContent } from '@/data/site';

//////////////////////////////
//// EXPERIENCE PAGE METADATA ///
//////////////////////////////

// Block metadata: Reads the experience page title and description from pageContent.
export const metadata = {
  title: pageContent.experience.metadataTitle,
  description: pageContent.experience.metadataDescription,
};

///////////////////////////////
//// EXPERIENCE PAGE COMPONENT ///
///////////////////////////////

// Component ExperiencePage: Renders the full experience section with a back link.
export default function ExperiencePage() {
  return (
    <SitePageShell>
      <Experience
        pageIntro
        heading={pageContent.experience.heading}
        subheading={pageContent.experience.subheading}
        headerBelow={(
          <Link href="/" className="page-back-link">
            {pageContent.experience.backHomeLabel}
          </Link>
        )}
      />
    </SitePageShell>
  );
}

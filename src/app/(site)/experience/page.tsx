import SitePageShell from '@/components/layout/SitePageShell';
import Experience from '@/components/sections/Experience';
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
        backHref="/#profile"
        backLabel={pageContent.experience.backHomeLabel}
      />
    </SitePageShell>
  );
}

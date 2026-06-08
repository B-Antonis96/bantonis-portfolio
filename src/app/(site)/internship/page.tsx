import SitePageShell from '@/components/layout/SitePageShell';
import Internship from '@/components/sections/Internship';
import { internshipCaseStudy } from '@/data/internship';

///////////////////////////////
//// INTERNSHIP PAGE METADATA ///
///////////////////////////////

// Block metadata: Uses the internship case copy for title and description.
export const metadata = {
  title: internshipCaseStudy.metadataTitle,
  description: internshipCaseStudy.metadataDescription,
};

////////////////////////////////
//// INTERNSHIP PAGE COMPONENT ///
////////////////////////////////

// Component InternshipPage: Places the internship case inside the shared site shell.
export default function InternshipPage() {
  return (
    <SitePageShell>
      <Internship />
    </SitePageShell>
  );
}

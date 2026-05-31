import Internship from '@/components/Internship';
import SitePageShell from '@/components/SitePageShell';
import { internshipCaseStudy } from '@/data/internship';

export const metadata = {
  title: internshipCaseStudy.metadataTitle,
  description: internshipCaseStudy.metadataDescription,
};

export default function InternshipPage() {
  return (
    <SitePageShell>
      <Internship />
    </SitePageShell>
  );
}

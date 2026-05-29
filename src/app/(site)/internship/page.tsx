import SiteNavbar from '@/components/SiteNavbar';
import Footer from '@/components/Footer';
import InternshipCaseStudy from '@/components/InternshipCaseStudy';
import { internshipCaseStudy } from '@/data/internship';

export const metadata = {
  title: internshipCaseStudy.metadataTitle,
  description: internshipCaseStudy.metadataDescription,
};

export default function InternshipPage() {
  return (
    <>
      <SiteNavbar />
      <main id="main">
        <InternshipCaseStudy />
      </main>
      <Footer />
    </>
  );
}

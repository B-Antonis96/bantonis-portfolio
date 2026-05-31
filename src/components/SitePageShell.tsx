import Footer from '@/components/Footer';
import SiteNavbar from '@/components/SiteNavbar';

type SitePageShellProps = {
  children: React.ReactNode;
};

export default function SitePageShell({ children }: SitePageShellProps) {
  return (
    <>
      <SiteNavbar />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}

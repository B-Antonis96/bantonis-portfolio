import Footer from '@/components/Footer';
import SiteNavbar from '@/components/SiteNavbar';

type SitePageShellProps = {
  children: React.ReactNode;
};

export default function SitePageShell({ children }: SitePageShellProps) {
  return (
    <div className="site-page-shell">
      <SiteNavbar />
      <main id="main" className="site-page-main">{children}</main>
      <Footer />
    </div>
  );
}

import { Inter } from 'next/font/google';
import '../site.css';
import SiteHeader from '../../components/site/SiteHeader';
import SiteFooter from '../../components/site/SiteFooter';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const metadata = {
  title: { default: 'Vulpine | Interior Finishes Supply', template: '%s | Vulpine' },
  description:
    'Vulpine supplies interior finish products for builders, developers, general contractors, and project teams nationwide, with project-focused sourcing, coordination, logistics, and service.',
};

export default function SiteLayout({ children }) {
  return (
    <div className={`vs ${inter.variable}`}>
      <a href="#main" className="vs-skip">Skip to content</a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  );
}

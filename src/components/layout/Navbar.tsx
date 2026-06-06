import { Link, useLocation } from 'react-router-dom';
import { StaggeredMenu } from '../../components/ui/staggered-menu';

const NAV_LINKS = [
  { link: '/services', label: 'Services', ariaLabel: 'View Services' },
  { link: '/research', label: 'Research', ariaLabel: 'View Research' },
  { link: '/products', label: 'Products', ariaLabel: 'View Products' },
  { link: '/glossary', label: 'Glossary', ariaLabel: 'View Glossary' },
  { link: '/careers', label: 'Careers', ariaLabel: 'View Careers' },
  { link: '/about', label: 'About', ariaLabel: 'About Us' },
  { link: '/contact', label: 'Talk to Us', ariaLabel: 'Contact NamoLabs' },
];

const SOCIAL_LINKS = [
  { label: 'Twitter', link: 'https://twitter.com/namolabs' },
  { label: 'LinkedIn', link: 'https://linkedin.com/company/namolabs' },
  { label: 'GitHub', link: 'https://github.com/namolabs' },
];

export default function Navbar() {
  const location = useLocation();

  return (
    <StaggeredMenu
      key={location.pathname}
      isFixed={true}
      position="right"
      items={NAV_LINKS}
      socialItems={SOCIAL_LINKS}
      logo={
        <Link
          to="/"
          className="flex items-center gap-2.5 font-mono text-[14px] font-extrabold tracking-[0.12em] uppercase text-lime group"
        >
          <img src="/logo.svg" alt="Namo Labs Logo" className="w-8 h-8 bg-white p-1 rounded-sm group-hover:brightness-90 transition-all" />
          <span className="mt-0.5">NAMO LABS</span>
        </Link>
      }
      menuButtonColor="#8FD400"
      openMenuButtonColor="#000000"
      colors={['#0C0C0C', '#111111', '#8FD400']}
      accentColor="#000000"
    />
  );
}

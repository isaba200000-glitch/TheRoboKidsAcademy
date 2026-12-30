import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { ACADEMY_ASSETS } from '../data/defaultContent';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Courses', to: '/courses' },
  { label: 'Teachers', to: '/teachers' },
  { label: 'Events', to: '/events' },
  { label: 'Olympiad', to: '/olympiad' },
  { label: 'Gallery', to: '/gallery' },
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#101C35]/96 backdrop-blur-md shadow-[0_6px_24px_rgba(16,28,53,0.18)] border-b border-[#C5A15B]/25'
          : 'bg-[#101C35] border-b border-[#26354D]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-6">
        <Link
          to="/"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group"
          aria-label="Robo Kids Academy — Home"
        >
          <span className="w-10 h-10 rounded-md bg-[#FAF9F6] p-0.5 overflow-hidden shrink-0 ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-105">
            <img
              src={ACADEMY_ASSETS.academyLogo}
              alt="Robo Kids Academy official logo"
              className="w-full h-full object-contain"
            />
          </span>
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-white group-hover:text-[#C5A15B] transition-colors">
            Robo Kids Academy
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-[15px] font-medium text-[#D9DEE7]"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `nav-link-underline whitespace-nowrap shrink-0 py-1 transition-colors ${
                  isActive ? 'text-white' : 'text-[#D9DEE7] hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#101C35] bg-[#C5A15B] hover:bg-[#B58F48] rounded-md transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
          >
            Contact Us
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#26354D] text-white hover:bg-[#26354D] transition-colors shrink-0"
          >
            {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="lg:hidden bg-[#101C35] border-t border-[#26354D] px-5 py-4 page-enter"
        >
          <ul className="flex flex-col divide-y divide-[#26354D]">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `block py-3 text-base font-medium transition-colors ${
                      isActive ? 'text-[#C5A15B]' : 'text-[#D9DEE7] hover:text-white'
                    }`
                  }
                >
                  {item.label === 'Olympiad' ? 'STEM Olympiad' : item.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-3">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#101C35] bg-[#C5A15B] hover:bg-[#B58F48] rounded-md transition-colors"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

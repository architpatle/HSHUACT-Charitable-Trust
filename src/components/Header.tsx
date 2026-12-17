import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { HandHeart, Menu, X } from 'lucide-react';
import { ORG } from '@/data/content';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-navy-100/70 bg-sand/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3" aria-label={ORG.shortName}>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-navy-600 font-serif text-sm font-semibold tracking-wide text-sand">
            SH
          </span>
          <span className="max-w-[16rem] font-serif text-sm font-semibold leading-tight text-navy-600 sm:text-base">
            Hazrat Shatir Hakimi Urdu Academy
            <span className="block text-xs font-normal tracking-wide text-teal-600">
              Charitable Trust · Kamptee, Nagpur
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors duration-200 hover:text-terracotta-400 ${
                  isActive ? 'text-terracotta-400' : 'text-navy-600'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/#contribute"
            className="btn-primary"
            onClick={(e) => {
              if (location.pathname === '/') {
                e.preventDefault();
                document.getElementById('contribute')?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            <HandHeart className="h-4 w-4" />
            Support Our Work
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy-100 bg-white text-navy-600 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-navy-100/70 bg-sand px-4 pb-6 pt-2 lg:hidden">
          <nav className="flex flex-col">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `border-b border-navy-100/60 py-4 font-serif text-lg transition-colors hover:text-terracotta-400 ${
                    isActive ? 'text-terracotta-400' : 'text-navy-600'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <Link to="/#contribute" className="btn-primary mt-5 w-full">
            <HandHeart className="h-4 w-4" />
            Support Our Work
          </Link>
        </div>
      )}
    </header>
  );
}

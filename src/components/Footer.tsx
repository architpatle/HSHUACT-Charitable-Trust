import { Link } from 'react-router-dom';
import { HandHeart, Mail, MapPin, Phone } from 'lucide-react';
import { ORG } from '@/data/content';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-600 text-sand">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-terracotta-400 font-serif text-sm font-semibold text-white">
                SH
              </span>
              <p className="font-serif text-lg font-semibold leading-snug">
                Hazrat Shatir Hakimi Urdu Academy
                <span className="block text-sm font-normal text-navy-200">
                  Charitable Trust
                </span>
              </p>
            </div>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-navy-100">
              A registered public trust undertaking charitable activities for
              financially disadvantaged families and community welfare —
              including food assistance, community and Urs Mubarak activities,
              and health checkup camps.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta-200">
              Navigate
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About' },
                { to: '/contact', label: 'Contact' },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="inline-flex items-center gap-2 text-navy-100 transition-colors hover:text-terracotta-200"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/#contribute"
                  className="inline-flex items-center gap-2 text-terracotta-200 transition-colors hover:text-white"
                >
                  <HandHeart className="h-4 w-4" />
                  Support Our Work
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta-200">
              Reach Us
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-navy-100">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-200" />
                <span>{ORG.address}</span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-200" />
                <span>
                  Email:
                  <span className="mx-1 rounded-md bg-navy-700 px-2 py-0.5 text-xs uppercase tracking-wider text-navy-200">
                    To be added
                  </span>
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-200" />
                <span>
                  Telephone:
                  <span className="mx-1 rounded-md bg-navy-700 px-2 py-0.5 text-xs uppercase tracking-wider text-navy-200">
                    To be added
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-navy-500/60 pt-8 text-xs text-navy-200 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {ORG.shortName}. All rights reserved.
          </p>
          <p>
            Registration No. {ORG.registration} · {ORG.locationShort}
          </p>
        </div>
      </div>
    </footer>
  );
}

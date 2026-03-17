import { Link, NavLink } from 'react-router-dom';
import { site } from '../siteData';
import { PropsWithChildren } from 'react';

const navigation = [
  { to: '/', label: 'Start' },
  { to: '/leistungen', label: 'Leistungen' },
  { to: '/vorteile', label: 'Vorteile' },
  { to: '/qualitaetskonzept', label: 'Qualitätskonzept' },
  { to: '/faq', label: 'FAQ' },
  { to: '/ueber-uns', label: 'Über uns' },
  { to: '/kontakt', label: 'Kontakt' },
];

export default function Layout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 gap-6">
          <Link to="/" className="text-left transition hover:opacity-80 shrink-0">
            <div className="text-xl font-semibold tracking-tight md:text-2xl">{site.shortName}</div>
            <div className="text-sm text-slate-500">Ambulante Sozial- & Betreuungshilfe</div>
          </Link>
          <nav className="hidden md:flex flex-wrap items-center justify-center gap-2 text-sm text-slate-600 flex-1">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2 transition ${isActive ? 'bg-slate-900 text-white' : 'hover:bg-slate-100 hover:text-slate-900'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <Link
            to="/kontakt"
            className="hidden md:inline-flex rounded-2xl bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700 shrink-0"
          >
            Anfragen
          </Link>
        </div>
      </header>

      <main>{children}</main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} {site.businessName}</div>
          <div className="flex gap-6">
            <a href="#" className="transition hover:text-slate-900">Impressum</a>
            <a href="#" className="transition hover:text-slate-900">Datenschutz</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

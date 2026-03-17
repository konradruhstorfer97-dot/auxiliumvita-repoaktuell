import { Link } from 'react-router-dom';
import { site } from '../siteData';
import SectionHeader from './SectionHeader';

export default function ContactCta() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="rounded-[36px] border border-slate-200 bg-slate-950 px-8 py-10 text-white md:px-12 md:py-12">
          <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-end">
            <div>
              <SectionHeader
                eyebrow="Kontakt"
                title="Unverbindlich anfragen"
                text="Gerne besprechen wir in einem ersten Gespräch, welche Unterstützung sinnvoll ist, welche Leistungen in Frage kommen und wie eine mögliche Finanzierung über die Pflegekasse aussehen kann."
                invert
              />
            </div>
            <address className="grid gap-5 rounded-[28px] bg-white p-8 text-slate-900 not-italic">
              <div>
                <div className="text-sm text-slate-500">Telefon</div>
                <a className="mt-1 block text-lg font-medium" href={site.phoneHref}>{site.phoneDisplay}</a>
              </div>
              <div>
                <div className="text-sm text-slate-500">E-Mail</div>
                <a className="mt-1 block text-lg font-medium break-all" href={`mailto:${site.email}`}>{site.email}</a>
              </div>
              <div>
                <div className="text-sm text-slate-500">Standort</div>
                <div className="mt-1 text-lg font-medium">{site.address}</div>
              </div>
              <Link
                to="/kontakt"
                className="mt-2 inline-flex items-center justify-center rounded-2xl bg-slate-900 px-6 py-3.5 text-base font-medium text-white transition hover:bg-slate-700"
              >
                Kontakt aufnehmen
              </Link>
            </address>
          </div>
        </div>
      </div>
    </section>
  );
}

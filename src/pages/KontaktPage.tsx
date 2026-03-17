import SectionHeader from '../components/SectionHeader';
import Seo from '../components/Seo';
import { site } from '../siteData';

export default function KontaktPage() {
  const mailSubject = encodeURIComponent('Anfrage über die Website – Auxilium Vita');
  const mailBody = encodeURIComponent(`Guten Tag,

ich interessiere mich für Unterstützung im Alltag durch Auxilium Vita.

Name:
Telefonnummer:
Ort:
Gewünschte Leistung:
Kurze Beschreibung meines Anliegens:

Mit freundlichen Grüßen`);
  const mailHref = `mailto:${site.email}?subject=${mailSubject}&body=${mailBody}`;

  return (
    <>
      <Seo
        title="Kontakt | Auxilium Vita – Alltagshilfe in Pilsting"
        description="Kontakt zu Auxilium Vita: Kontaktformular, E-Mail, Anschrift und Anfrage zur Alltagshilfe in Pilsting und Niederbayern."
        canonical={`${site.domain}/kontakt`}
      />
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <SectionHeader
          eyebrow="Kontakt"
          title="Kontakt, Anfrage und Erstkontakt"
          text="Nutzen Sie gerne das Kontaktformular oder schreiben Sie uns direkt per E-Mail. Wir melden uns schnellstmöglich zurück."
        />
        <div className="mt-12 grid gap-8 md:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-[0_16px_40px_rgba(15,23,42,0.04)]">
            <h2 className="text-2xl font-semibold tracking-tight">Kontaktformular</h2>
            <p className="mt-3 leading-7 text-slate-600">
              Der Button öffnet eine vorbereitete E-Mail an uns. Ergänzen Sie einfach Ihre Angaben und senden Sie die Nachricht ab.
            </p>
            <form className="mt-8 grid gap-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Name</label>
                <input className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-500" placeholder="Ihr Name" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">E-Mail oder Telefonnummer</label>
                <input className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-500" placeholder="Ihre Kontaktdaten" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Gewünschte Leistung</label>
                <select className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-500">
                  <option>Unterstützung im Haushalt</option>
                  <option>Alltagsbegleitung</option>
                  <option>Pflegebegleitung</option>
                  <option>Beratung / Orientierung</option>
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Nachricht</label>
                <textarea className="min-h-[150px] w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-500" placeholder="Beschreiben Sie kurz Ihr Anliegen" />
              </div>
              <a href={mailHref} className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-6 py-3.5 text-base font-medium text-white transition hover:bg-slate-700">
                Kontakt aufnehmen
              </a>
            </form>
          </div>
          <div className="grid gap-6">
            <div className="rounded-[32px] border border-slate-200 bg-slate-50 p-8">
              <h2 className="text-2xl font-semibold tracking-tight">Kontaktdaten</h2>
              <div className="mt-6 grid gap-5 text-slate-700">
                <div>
                  <div className="text-sm text-slate-500">E-Mail</div>
                  <a className="mt-1 block text-lg font-medium break-all" href={`mailto:${site.email}`}>{site.email}</a>
                </div>
                <div>
                  <div className="text-sm text-slate-500">Telefon</div>
                  <a className="mt-1 block text-lg font-medium" href={site.phoneHref}>{site.phoneDisplay}</a>
                </div>
                <div>
                  <div className="text-sm text-slate-500">Anschrift</div>
                  <div className="mt-1 text-lg font-medium">{site.address}</div>
                </div>
              </div>
            </div>
            <div className="rounded-[32px] border border-emerald-200 bg-emerald-50 p-8 text-slate-700">
              <h2 className="text-2xl font-semibold tracking-tight">Hinweis</h2>
              <p className="mt-4 leading-8">
                Gerne besprechen wir in einem ersten Kontakt, welche Unterstützung sinnvoll ist, welche Leistungen in Frage kommen und wie eine mögliche Finanzierung über die Pflegekasse aussehen kann.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

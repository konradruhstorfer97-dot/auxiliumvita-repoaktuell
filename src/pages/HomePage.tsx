import { Link } from 'react-router-dom';
import ContactCta from '../components/ContactCta';
import SectionHeader from '../components/SectionHeader';
import Seo from '../components/Seo';
import { site } from '../siteData';

export default function HomePage() {
  return (
    <>
      <Seo
        title="Alltagshilfe in Pilsting & Niederbayern | Auxilium Vita"
        description="Auxilium Vita bietet Unterstützung im Haushalt, Alltagsbegleitung und Pflegebegleitung in Pilsting und Niederbayern."
        canonical={`${site.domain}/`}
      />
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.10),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(15,23,42,0.05),transparent_30%)]" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1.2fr_0.8fr] md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-800">
              Anerkanntes Angebot zur Unterstützung im Alltag nach § 45a SGB XI
            </div>
            <h1 className="mt-7 text-4xl font-semibold tracking-tight text-slate-950 md:text-6xl md:leading-[1.05]">
              Unterstützung im Alltag in Pilsting und Niederbayern
              <span className="block text-slate-500">persönlich, verlässlich und alltagsnah.</span>
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-600">
              {site.businessName} unterstützt Menschen, die im Alltag Hilfe brauchen. Dazu gehören Unterstützung im Haushalt,
              Alltagsbegleitung und Pflegebegleitung – persönlich, strukturiert und mit Blick auf die individuelle Lebenssituation.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/kontakt"
                className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-6 py-3.5 text-base font-medium text-white transition hover:bg-slate-700"
              >
                Kontakt aufnehmen
              </Link>
              <Link
                to="/leistungen"
                className="inline-flex items-center justify-center rounded-2xl border border-slate-300 px-6 py-3.5 text-base font-medium text-slate-800 transition hover:bg-slate-50"
              >
                Leistungen ansehen
              </Link>
            </div>
          </div>
          <aside className="grid gap-4 self-start">
            <div className="rounded-[28px] border border-slate-200 bg-white p-7 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
              <div className="text-sm text-slate-500">Für wen wir da sind</div>
              <div className="mt-3 text-2xl font-semibold tracking-tight">Für alle, die im Alltag Unterstützung brauchen</div>
              <p className="mt-4 leading-7 text-slate-600">
                Unser Ziel ist spürbare Entlastung, mehr Sicherheit im Alltag und Unterstützung dort, wo sie wirklich gebraucht wird.
                Menschen mit Pflegegrad können dabei in vielen Fällen Unterstützung über die Pflegekasse nutzen.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-6">
                <div className="text-2xl font-semibold tracking-tight">direkt</div>
                <p className="mt-2 text-sm leading-6 text-slate-600">Auf Wunsch direkte Abrechnung mit der Pflegekasse.</p>
              </div>
              <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-6">
                <div className="text-2xl font-semibold tracking-tight">regional</div>
                <p className="mt-2 text-sm leading-6 text-slate-600">Für Pilsting und den Raum Niederbayern.</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-12">
        <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-8">
          <SectionHeader
            eyebrow="Auf einen Blick"
            title="Was Auxilium Vita für Sie besonders macht"
            text="Unsere Unterstützung soll im Alltag wirklich entlasten, Sicherheit geben und organisatorische Wege einfacher machen."
          />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <article>
              <h3 className="text-lg font-semibold">Anerkannte Leistungen</h3>
              <p className="mt-2 leading-7 text-slate-600">
                Unsere Leistungen sind nach § 45a SGB XI anerkannt und können in vielen Fällen über die Pflegekasse genutzt werden.
              </p>
            </article>
            <article>
              <h3 className="text-lg font-semibold">Persönliche Entlastung im Alltag</h3>
              <p className="mt-2 leading-7 text-slate-600">
                Wir unterstützen dort, wo im Alltag wirklich Hilfe gebraucht wird – zuverlässig, menschlich und alltagsnah.
              </p>
            </article>
            <article>
              <h3 className="text-lg font-semibold">Einfache Organisation</h3>
              <p className="mt-2 leading-7 text-slate-600">
                Auf Wunsch helfen wir auch dabei, Leistungen, Finanzierungsmöglichkeiten und die Abrechnung verständlich einzuordnen.
              </p>
            </article>
          </div>
        </div>
      </section>
      <ContactCta />
    </>
  );
}

import ContactCta from '../components/ContactCta';
import SectionHeader from '../components/SectionHeader';
import Seo from '../components/Seo';
import { qualityConceptSections, site } from '../siteData';

export default function QualitaetskonzeptPage() {
  return (
    <>
      <Seo
        title="Qualitätskonzept | Auxilium Vita"
        description="Qualitätskonzept bei Auxilium Vita: geschultes Team, klare Abläufe und verlässliche Unterstützung im Alltag."
        canonical={`${site.domain}/qualitaetskonzept`}
      />
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <SectionHeader
          eyebrow="Qualitätskonzept"
          title="Unser Qualitätskonzept: verlässlich, menschlich und strukturiert"
          text="Unser Qualitätskonzept bildet die Grundlage für eine persönliche, sichere und nachvollziehbare Unterstützung im Alltag."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {qualityConceptSections.map((section) => (
            <article
              key={section.title}
              className={`rounded-[28px] border p-8 ${section.highlight ? 'border-emerald-200 bg-emerald-50 text-slate-700' : 'border-slate-200 bg-white'} shadow-[0_16px_40px_rgba(15,23,42,0.04)]`}
            >
              <h2 className="text-2xl font-semibold tracking-tight">{section.title}</h2>
              {'paragraphs' in section && section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-4 leading-8 text-slate-600">{paragraph}</p>
              ))}
              {'bullets' in section && section.bullets ? (
                <ul className="mt-6 space-y-3 text-slate-600">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>• {bullet}</li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>
      </section>
      <ContactCta />
    </>
  );
}

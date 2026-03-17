import ContactCta from '../components/ContactCta';
import SectionHeader from '../components/SectionHeader';
import Seo from '../components/Seo';
import { faq, site } from '../siteData';

export default function UeberUnsPage() {
  return (
    <>
      <Seo
        title="Über uns | Auxilium Vita – Ambulante Sozial- & Betreuungshilfe"
        description="Erfahren Sie mehr über Auxilium Vita, unser Team, unsere Werte und unsere Unterstützung im Alltag in Pilsting und Niederbayern."
        canonical={`${site.domain}/ueber-uns`}
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-[1fr_0.9fr] md:py-24">
        <div>
          <SectionHeader eyebrow="Über uns" title={site.businessName} />
          <p className="mt-5 text-lg leading-8 text-slate-600">
            {site.businessName} steht für alltagsnahe Unterstützung mit Verlässlichkeit, persönlicher Nähe und einem klaren Blick für das, was Familien im Alltag wirklich hilft.
          </p>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Wir möchten Unterstützung so gestalten, dass sie nicht unpersönlich oder kompliziert wirkt, sondern menschlich, klar und im Alltag wirklich hilfreich ist.
          </p>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Unser Team ist geschult, arbeitet verantwortungsvoll und besteht aus Menschen, die Freude an der Begleitung und Unterstützung anderer haben.
          </p>
        </div>
        <aside className="rounded-[32px] bg-slate-900 p-8 text-white shadow-[0_24px_60px_rgba(15,23,42,0.18)]">
          <h2 className="text-2xl font-semibold tracking-tight">Häufige Fragen</h2>
          <div className="mt-6 grid gap-4">
            {faq.slice(0, 4).map((item) => (
              <div key={item.question} className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-slate-200">
                <div className="font-medium">{item.question}</div>
                <div className="mt-2 text-sm leading-6 text-slate-300">{item.answer}</div>
              </div>
            ))}
          </div>
        </aside>
      </section>
      <ContactCta />
    </>
  );
}

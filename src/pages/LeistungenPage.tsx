import ContactCta from '../components/ContactCta';
import SectionHeader from '../components/SectionHeader';
import Seo from '../components/Seo';
import { services, site } from '../siteData';

export default function LeistungenPage() {
  return (
    <>
      <Seo
        title="Leistungen | Auxilium Vita – Alltagshilfe in Pilsting"
        description="Leistungen von Auxilium Vita: Unterstützung im Haushalt, Alltagsbegleitung und Pflegebegleitung in Pilsting und Niederbayern."
        canonical={`${site.domain}/leistungen`}
      />
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <SectionHeader
          eyebrow="Leistungen"
          title="Unterstützung im Haushalt, Alltagsbegleitung und Pflegebegleitung"
          text="Jeder Mensch braucht etwas anderes. Deshalb richten wir unsere Unterstützung an der persönlichen Situation, dem Alltag und dem tatsächlichen Bedarf aus."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((item) => (
            <article key={item.title} className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-[0_16px_40px_rgba(15,23,42,0.04)]">
              <h2 className="text-2xl font-semibold tracking-tight">{item.title}</h2>
              <p className="mt-4 leading-7 text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>
      </section>
      <ContactCta />
    </>
  );
}

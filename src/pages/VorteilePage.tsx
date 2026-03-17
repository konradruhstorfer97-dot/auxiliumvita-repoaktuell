import ContactCta from '../components/ContactCta';
import SectionHeader from '../components/SectionHeader';
import Seo from '../components/Seo';
import { benefits, site } from '../siteData';

export default function VorteilePage() {
  return (
    <>
      <Seo
        title="Vorteile | Auxilium Vita – Pflegekasse & § 45a SGB XI"
        description="Vorteile von Auxilium Vita: anerkannte Leistungen nach § 45a SGB XI, direkte Abrechnung, Entlastungsbetrag und bis zu 40 % der Pflegesachleistungen."
        canonical={`${site.domain}/vorteile`}
      />
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <SectionHeader
          eyebrow="Vorteile"
          title="Warum Auxilium Vita für viele Familien eine Erleichterung ist"
          text="Viele Leistungen können über die Pflegekasse genutzt werden. Gleichzeitig profitieren Familien von klaren Abläufen, direkter Kommunikation und persönlicher Unterstützung."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {benefits.map((item) => (
            <article key={item.title} className="rounded-[28px] border border-slate-200 bg-white p-7 shadow-[0_16px_40px_rgba(15,23,42,0.04)]">
              <h2 className="text-xl font-semibold tracking-tight">{item.title}</h2>
              <p className="mt-4 leading-7 text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 rounded-[28px] border border-emerald-200 bg-emerald-50 p-7 text-slate-700">
          <p className="leading-8">
            Gerne erklären wir verständlich, welche Leistungen über den Entlastungsbetrag oder über bis zu 40 % der Pflegesachleistungen genutzt werden können.
          </p>
        </div>
      </section>
      <ContactCta />
    </>
  );
}

import ContactCta from '../components/ContactCta';
import SectionHeader from '../components/SectionHeader';
import Seo from '../components/Seo';
import { faq, site } from '../siteData';

export default function FaqPage() {
  return (
    <>
      <Seo
        title="FAQ | Auxilium Vita – Häufige Fragen zur Alltagshilfe"
        description="Häufige Fragen zu Unterstützung im Alltag, Pflegekasse, Abrechnung und Leistungen von Auxilium Vita."
        canonical={`${site.domain}/faq`}
      />
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <SectionHeader
          eyebrow="FAQ"
          title="Häufige Fragen zu Alltagshilfe, Pflegekasse und Ablauf"
          text="Hier finden Sie klare Antworten auf häufige Fragen zu Unterstützung im Alltag, Pflegekasse, Entlastungsbetrag, Pflegesachleistungen und dem Ablauf einer Anfrage."
        />
        <div className="mt-12 grid gap-6">
          {faq.map((item) => (
            <article key={item.question} className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-[0_16px_40px_rgba(15,23,42,0.04)]">
              <h2 className="text-xl font-semibold tracking-tight">{item.question}</h2>
              <p className="mt-4 leading-8 text-slate-600">{item.answer}</p>
            </article>
          ))}
        </div>
      </section>
      <ContactCta />
    </>
  );
}

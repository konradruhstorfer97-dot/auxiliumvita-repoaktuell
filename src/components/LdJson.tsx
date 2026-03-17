import { faq, site } from '../siteData';

export default function LdJson() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        name: site.businessName,
        url: site.domain,
        telephone: site.phoneDisplay,
        email: site.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Oberdaching 4a',
          postalCode: '94431',
          addressLocality: 'Pilsting',
          addressRegion: 'Bayern',
          addressCountry: 'DE',
        },
        areaServed: ['Pilsting', 'Niederbayern'],
        knowsAbout: [
          'Unterstützung im Haushalt',
          'Alltagsbegleitung',
          'Pflegebegleitung',
          '§ 45a SGB XI',
          'Entlastungsbetrag',
          'Pflegesachleistungen',
          'Pflegekasse',
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
      {
        '@type': 'WebSite',
        name: site.businessName,
        url: site.domain,
        inLanguage: 'de-DE',
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

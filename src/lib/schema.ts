import { site, type Faq } from './site';

export const businessId = `${site.url}/#business`;

export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['ClothingStore', 'LocalBusiness'],
    '@id': businessId,
    name: site.name,
    description: site.description,
    url: site.url,
    image: `${site.url}/opengraph-image`,
    logo: `${site.url}/logo.png`,
    telephone: site.phone.tel,
    email: site.email,
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    hasMap: site.mapsUrl,
    geo: { '@type': 'GeoCoordinates', ...site.geo },
    areaServed: site.areas.map((name) => ({ '@type': 'Place', name: `${name}, Bengaluru` })),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: site.hours.days,
        opens: site.hours.opens,
        closes: site.hours.closes,
      },
    ],
    contactPoint: [
      { '@type': 'ContactPoint', telephone: site.phone.tel, contactType: 'customer service', areaServed: 'IN' },
      { '@type': 'ContactPoint', telephone: site.phoneAlt.tel, contactType: 'customer service', areaServed: 'IN' },
    ],
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

export function serviceSchema(s: {
  name: string;
  description: string;
  path: string;
  startingPrice?: { item: string; amount: number; note: string };
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    serviceType: s.name,
    description: s.description,
    url: `${site.url}${s.path}`,
    provider: { '@id': businessId },
    areaServed: { '@type': 'City', name: 'Bengaluru' },
    ...(s.startingPrice && {
      offers: {
        '@type': 'Offer',
        name: s.startingPrice.item,
        description: s.startingPrice.note,
        priceSpecification: { '@type': 'PriceSpecification', minPrice: s.startingPrice.amount, priceCurrency: 'INR' },
      },
    }),
  };
}

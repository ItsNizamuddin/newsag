// Single source of truth for business details (NAP: name, address, phone).
// Every page, schema, email and the footer read from here — edit once.

export type Faq = { question: string; answer: string };

const address = {
  street: '42, 1st Cross Rd, near Newton Public School, 7th Sector, HSR Layout',
  locality: 'Bengaluru',
  region: 'Karnataka',
  postalCode: '560068',
  country: 'IN',
};

const NAME = 'New Sag Door Step Tailor';

const fullAddress = `${address.street}, ${address.locality}, ${address.region} ${address.postalCode}`;

export const site = {
  name: NAME,
  url: 'https://newsagdoortailors.com',
  tagline: 'Gents tailor & doorstep tailoring in HSR Layout, Bengaluru',
  description:
    'Family-run gents tailor in HSR Layout, Bengaluru with 20+ years of experience. Shirt & trouser stitching, suits, alterations, uniforms and doorstep measurement across Bengaluru.',
  yearsExperience: 20,
  phone: { display: '+91 78999 66494', tel: '+917899966494' },
  phoneAlt: { display: '+91 94803 01670', tel: '+919480301670' },
  whatsapp: { display: '+91 94803 01670', number: '919480301670' },
  email: 'newsagtailor@gmail.com',
  address,
  fullAddress,
  // The shop's own Google Business listing.
  mapsUrl: 'https://www.google.com/maps?cid=5420635517856001061',
  geo: { latitude: 12.9067696, longitude: 77.6356287 },
  mapsEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`,
  hours: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '20:00',
    label: 'Mon – Sat, 9:00 AM – 8:00 PM',
  },
  // Neighbourhoods we visit for doorstep appointments. Edit to match real coverage.
  areas: [
    'HSR Layout',
    'Koramangala',
    'BTM Layout',
    'Bellandur',
    'Agara',
    'Haralur Road',
    'Sarjapur Road',
    'Bommanahalli',
    'Madiwala',
    'Jayanagar',
    'JP Nagar',
    'Electronic City',
  ],
} as const;

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Uniforms', href: '/uniforms' },
  { label: 'Our Story', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function whatsappLink(message = `Hello ${NAME}, I'd like to book a tailoring appointment.`) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export const generalFaqs: Faq[] = [
  {
    question: 'How does the doorstep tailoring service work?',
    answer:
      'Book by phone, WhatsApp or the form on this site. Our tailor visits your home or office at the time you choose, takes your measurements, and discusses style and fabric. The garment is stitched in our HSR Layout workshop and brought back to you for a trial fitting.',
  },
  {
    question: 'Which areas of Bengaluru do you cover for home visits?',
    answer:
      'We regularly visit HSR Layout, Koramangala, BTM Layout, Bellandur, Sarjapur Road, Jayanagar, JP Nagar, Electronic City and nearby areas. If you are elsewhere in Bengaluru, call us and we will try to arrange a visit.',
  },
  {
    question: 'How long does stitching take?',
    answer:
      'Simple alterations are often ready in 1–3 days. Shirts and trousers usually take about a week, and suits typically 10–14 days. Tell us if you have a wedding or event date and we will plan around it.',
  },
  {
    question: 'Can I give my own fabric?',
    answer:
      'Yes. Most customers give us their own fabric. We will tell you how much material is needed before you buy, so nothing is wasted.',
  },
  {
    question: 'What if the fit is not right?',
    answer:
      'Fit adjustments after your trial are free within 30 days of delivery. We collect the garment, correct it, and return it to you.',
  },
];

import type { Faq } from './site';
import type { IconName } from '@/components/Icon';
import type { ArtName } from '@/components/Art';

export type Service = {
  slug: string;
  name: string;
  short: string;
  icon: IconName;
  /** Illustration shown on cards and the service page. */
  art: ArtName;
  /** Set when the service lives on its own dedicated page instead of /services/[slug]. */
  href?: string;
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  includes: string[];
  goodFor: string[];
  faqs: Faq[];
  /** Starting price in rupees. Only set prices confirmed by the owner. */
  startingPrice?: { item: string; amount: number; note: string };
};

/** e.g. "Shirt stitching from ₹699" */
export const priceLabel = (p: { item: string; amount: number }) => `${p.item} from ₹${p.amount.toLocaleString('en-IN')}`;

export const services: Service[] = [
  {
    slug: 'doorstep-tailoring',
    art: 'doorstep',
    name: 'Doorstep Measurement & Pickup',
    short: 'We come to your home or office to measure, collect and deliver. No trips to the shop.',
    icon: 'home',
    metaTitle: 'Doorstep Tailor in Bengaluru – Home Measurement & Pickup',
    metaDescription:
      'Book a tailor at your doorstep in HSR Layout, Koramangala, BTM and nearby areas. Home measurement, fabric pickup, trial fitting and delivery. Call +91 78999 66494.',
    intro: [
      'Finding time to visit a tailor twice — once for measurements and again for the trial — is hard in Bengaluru traffic. Our doorstep service removes both trips.',
      'Our tailor visits you at a time you choose, takes measurements, notes how you like your clothes to fit, and collects your fabric or garments. Everything is stitched in our HSR Layout workshop and brought back to you for a trial.',
    ],
    includes: [
      'Home or office visit at your preferred time slot',
      'Full body measurements recorded and kept for future orders',
      'Fabric and garment pickup',
      'Trial fitting at your doorstep',
      'Final delivery, with free fit adjustments within 30 days',
    ],
    goodFor: ['Working professionals', 'Senior citizens', 'Families ordering together', 'Bulk and repeat orders'],
    faqs: [
      {
        question: 'Is there an extra charge for a home visit?',
        answer: 'The home visit is not included in our stitching price. Call us with your area and order, and we will tell you the visit charge before we book the appointment.',
      },
      {
        question: 'Do you keep my measurements?',
        answer: 'Yes. Your measurements are saved, so repeat orders can often be placed with just a phone call or WhatsApp message.',
      },
    ],
  },
  {
    slug: 'shirt-trouser-stitching',
    art: 'shirt',
    name: 'Shirt & Trouser Stitching',
    startingPrice: { item: 'Shirt stitching', amount: 699, note: 'Stitching only. Fabric and home visit are extra.' },
    short: 'Office shirts, casual shirts and trousers stitched to your exact measurements.',
    icon: 'shirt',
    metaTitle: 'Shirt & Pant Stitching in HSR Layout, Bengaluru',
    metaDescription:
      'Shirt stitching from ₹699 in Bengaluru. Formal and casual shirts and trousers made to your measurements in HSR Layout. Doorstep measurement available.',
    intro: [
      'Ready-made shirts rarely fit everywhere at once — if the shoulders fit, the sleeves are long; if the waist fits, the seat is tight. A stitched shirt or pair of trousers is cut for your body, so it fits from the first wear.',
      'Bring your own fabric or tell us what you need. We advise how much material to buy, the collar and cuff style that suits you, and the right fit for office or casual wear.',
    ],
    includes: [
      'Formal and casual shirts — full sleeve, half sleeve, slim or regular fit',
      'Collar, cuff, pocket and placket styles of your choice',
      'Formal trousers — flat-front or pleated, with your preferred rise and taper',
      'Casual and cotton pants',
      'Repeat orders from saved measurements',
    ],
    goodFor: ['Office wear', 'Hard-to-fit sizes', 'Festive shirts', 'Matching family sets'],
    faqs: [
      {
        question: 'How much does shirt stitching cost?',
        answer: 'Shirt stitching starts from ₹699 within Bengaluru. This is for stitching only. Fabric and home visit are not included. Call or WhatsApp us with what you need and we will confirm the price before we start.',
      },
      {
        question: 'How much fabric do I need for a shirt and trousers?',
        answer: 'It depends on your size and the fabric width. Share your measurements or book a visit and we will tell you the exact length before you buy.',
      },
      {
        question: 'Can you copy a shirt I already like?',
        answer: 'Yes. Give us a shirt that fits you well and we can use it as a reference, adjusting anything you would like changed.',
      },
    ],
  },
  {
    slug: 'suit-blazer-tailoring',
    art: 'suit',
    name: 'Suits, Blazers & Tuxedos',
    short: 'Two-piece and three-piece suits, blazers, waistcoats and tuxedos cut to your build.',
    icon: 'suit',
    metaTitle: 'Custom Suit & Blazer Tailoring in Bengaluru',
    metaDescription:
      'Made-to-measure suits, blazers, waistcoats and tuxedos in HSR Layout, Bengaluru. 20+ years of tailoring experience, doorstep measurement and trial fitting.',
    intro: [
      'A suit should sit cleanly on the shoulders, close without pulling across the chest, and move with you. That only happens when it is cut for your build.',
      'We stitch two-piece and three-piece suits, single and double-breasted blazers, waistcoats and tuxedos for office, weddings and formal events — with at least one trial fitting before delivery.',
    ],
    includes: [
      'Two-piece and three-piece suits',
      'Single and double-breasted blazers',
      'Waistcoats and Nehru-style jackets',
      'Tuxedos and dinner jackets',
      'Lapel, vent, button and lining choices',
      'Trial fitting before final finishing',
    ],
    goodFor: ['Weddings & receptions', 'Office and interviews', 'Corporate events', 'Groom and family sets'],
    faqs: [
      {
        question: 'How long does a suit take?',
        answer: 'A suit typically takes 10–14 days including the trial. For weddings and urgent events, tell us your date and we will try to arrange a faster timeline.',
      },
      {
        question: 'How many fittings are needed?',
        answer: 'Usually one trial fitting before final finishing is enough. If anything needs adjusting after delivery, fit corrections are free within 30 days.',
      },
    ],
  },
  {
    slug: 'alterations',
    art: 'alterations',
    name: 'Alterations & Repairs',
    short: 'Shorten, take in, let out, re-taper or repair — make clothes you own fit again.',
    icon: 'scissors',
    metaTitle: 'Clothing Alterations in HSR Layout, Bengaluru – Shirts, Pants, Jackets',
    metaDescription:
      'Expert clothing alterations near HSR Layout, Bengaluru: trouser hemming, waist and fit adjustments, sleeve shortening, jacket and coat alterations, zip and lining repair.',
    intro: [
      'Good clothes deserve a second life. Whether you have lost weight, gained some, or bought something off the rack that almost fits, the right alteration makes it feel made for you.',
      'We handle everyday men’s alterations as well as the difficult ones — shoulder and chest adjustments on jackets, lining replacement and re-tapering trousers.',
    ],
    includes: [
      'Trouser and jeans hemming, waist and seat adjustments, tapering',
      'Shirt sleeve shortening and side-seam fitting',
      'Coat and jacket sleeves, shoulders, chest and length',
      'Lining replacement and zip repair',
      'Button, hook and minor tear repairs',
    ],
    goodFor: ['Weight change', 'Ready-made clothes', 'Hand-me-downs', 'Favourite old garments'],
    faqs: [
      {
        question: 'How quickly can alterations be done?',
        answer: 'Simple alterations like hemming are often ready in 1–3 days. Jacket alterations can take longer depending on the work involved.',
      },
      {
        question: 'Can every garment be altered?',
        answer: 'Most can, but some changes are limited by how much extra fabric is inside the seams. We will check the garment and tell you honestly what is possible.',
      },
    ],
  },
  {
    slug: 'wedding-formal-wear',
    art: 'wedding',
    name: 'Wedding & Formal Wear',
    short: 'Stitching and alterations for weddings, receptions and ceremonies — planned around your date.',
    icon: 'ring',
    metaTitle: 'Wedding Suit Tailoring & Formal Wear Alterations in Bengaluru',
    metaDescription:
      'Wedding suits, blazers, reception wear and formal wear alterations in HSR Layout, Bengaluru. Timelines planned around your wedding date.',
    intro: [
      'Wedding outfits are worn on the days you will remember most. We plan your measurements, trial and delivery backwards from the event date so there is no last-minute stress.',
      'From the groom’s suit to matching outfits for the family, and alterations to ceremonial wear you already own, we take care of the fit and finishing.',
    ],
    includes: [
      'Wedding and reception suits, blazers and waistcoats',
      'Jacket and ethnic formal wear alterations',
      'Family and groomsmen orders',
      'Trial fitting scheduled well before the event',
      'Final pressing and delivery at your doorstep',
    ],
    goodFor: ['Grooms', 'Wedding families', 'Receptions & engagements', 'Formal events'],
    faqs: [
      {
        question: 'How early should I book for a wedding?',
        answer: 'Ideally 3–4 weeks before the event, so there is enough time for a trial and any adjustments. Call us even if your date is closer — we will tell you what is possible.',
      },
    ],
  },
  {
    slug: 'uniform-tailoring',
    art: 'blazer',
    name: 'Uniforms for Schools, Hospitals & Hotels',
    short: 'Bulk uniform stitching with group sizing at your institution.',
    icon: 'badge',
    href: '/uniforms',
    metaTitle: '',
    metaDescription: '',
    intro: [],
    includes: [],
    goodFor: [],
    faqs: [],
  },
  {
    slug: 'kids-clothing',
    art: 'kids',
    name: 'Children’s Clothing',
    short: 'School wear and occasion outfits for children, stitched or resized as they grow.',
    icon: 'child',
    metaTitle: 'Kids Clothing Stitching & Alterations in HSR Layout, Bengaluru',
    metaDescription:
      'Children’s clothing stitching and alterations in HSR Layout, Bengaluru: school uniforms, festive outfits, resizing and letting out as kids grow.',
    intro: [
      'Children grow quickly, and their clothes need to keep up. We resize school uniforms, let out hems and seams, and stitch occasion outfits for birthdays, festivals and family functions.',
    ],
    includes: [
      'School uniform stitching and resizing',
      'Letting out hems and seams as children grow',
      'Festive and function outfits',
      'Repairs to everyday wear',
    ],
    goodFor: ['School season', 'Festivals', 'Family functions', 'Growing kids'],
    faqs: [
      {
        question: 'Can you leave extra margin for growth?',
        answer: 'Yes. We can leave extra seam allowance in hems and side seams so the garment can be let out later.',
      },
    ],
  },
  {
    slug: 't-shirts-group-orders',
    art: 'tshirts',
    name: 'T-Shirts, Polos & Group Orders',
    short: 'Custom T-shirts and polos for teams, events, offices and clubs.',
    icon: 'tshirt',
    metaTitle: 'Custom T-Shirt & Polo Stitching for Groups in Bengaluru',
    metaDescription:
      'Custom T-shirts and polo shirts stitched for offices, schools, events, sports teams and clubs in Bengaluru. Group sizing and bulk orders.',
    intro: [
      'Need matching T-shirts for a team, event or office? We stitch custom T-shirts and polos in the sizes your group needs, with consistent quality across every piece.',
    ],
    includes: [
      'Round-neck and polo T-shirts',
      'Group sizing for teams and staff',
      'Bulk orders for events, schools and offices',
      'Custom fits for individual orders',
    ],
    goodFor: ['Sports teams', 'Corporate events', 'School houses', 'Clubs & groups'],
    faqs: [
      {
        question: 'Is there a minimum quantity for group orders?',
        answer: 'Call or WhatsApp us with the quantity and timeline. We will confirm what we can do and give you a quote before starting.',
      },
    ],
  },
  {
    slug: 'custom-stitching-embroidery',
    art: 'embroidery',
    name: 'Custom Stitching & Embroidery',
    short: 'One-off pieces, embroidery and home textile work such as curtain alterations.',
    icon: 'needle',
    metaTitle: 'Custom Stitching, Embroidery & Curtain Alterations in Bengaluru',
    metaDescription:
      'Custom stitching, name and logo embroidery, and curtain alterations in HSR Layout, Bengaluru. Tell us what you need and we will make it.',
    intro: [
      'Not everything fits into a category. If you have a design in mind, a garment to recreate, embroidery to add, or curtains that need resizing, talk to us.',
    ],
    includes: [
      'Custom garments from your design or reference',
      'Name and logo embroidery',
      'Curtain alterations',
      'Special requests — just ask',
    ],
    goodFor: ['Unique designs', 'Gifts', 'Home furnishing', 'Institution logos'],
    faqs: [
      {
        question: 'Can you work from a photo?',
        answer: 'Yes. Send a photo on WhatsApp and we will tell you if it can be made, how much fabric is needed, and the expected time.',
      },
    ],
  },
];

export function serviceHref(service: Service) {
  return service.href ?? `/services/${service.slug}`;
}

/** Services with their own /services/[slug] page. */
export const servicePages = services.filter((s) => !s.href);

export function getService(slug: string) {
  return servicePages.find((s) => s.slug === slug);
}

/** Options for the booking form dropdown. */
export const serviceOptions = [...services.map((s) => s.name), 'Other / Not sure'];

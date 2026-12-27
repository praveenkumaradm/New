import rawDeals from '../../data/deals.json';
import rawEmergency from '../../data/emergency.json';
import rawJobs from '../../data/jobs.json';
import rawListings from '../../data/listings.json';
import rawNewsTicker from '../../data/news-ticker.json';
import rawTourism from '../../data/tourism.json';

export interface NewsTickerItem {
  id: string;
  tag: string;
  text: string;
  url: string;
  external?: boolean;
  pinned?: boolean;
  date?: string;
}

export const NEWS_TICKER: NewsTickerItem[] = rawNewsTicker as NewsTickerItem[];

export interface BusinessListing {
  id: string;
  name: string;
  category: string;
  area: string;
  address: string;
  phone: string;
  whatsapp: string;
  hours: string;
  description: string;
  verified: boolean;
  directOwner?: boolean;
}

export interface EmergencyContact {
  id: string;
  name: string;
  group: string;
  area: string;
  phone: string;
  secondaryPhone?: string;
  hours: string;
  address: string;
  note: string;
  official: boolean;
  verifiedAt?: string;
}

export interface JobListing {
  id: string;
  title: string;
  employer: string;
  area: string;
  address: string;
  salary: string;
  jobType: string;
  experience: string;
  hours: string;
  description: string;
  phone: string;
  whatsapp: string;
  postedDate: string;
  verified: boolean;
}

export interface DealOffer {
  id: string;
  channel: 'local' | 'online';
  title: string;
  store: string;
  category: string;
  area: string;
  discountBadge: string;
  originalPrice: string;
  offerPrice: string;
  expiryDate: string;
  description: string;
  whatsapp?: string;
  phone?: string;
  dealUrl?: string;
  claimCode: string;
}

export interface TouristAttraction {
  id: string;
  name: string;
  location: string;
  distance: string;
  category: string;
  bestSeason: string;
  entryNote: string;
  highlights: string;
  travelTip: string;
}

export interface StayOption {
  id: string;
  tier: string;
  area: string;
  priceRange: string;
  bestFor: string;
  highlights: string;
  bookingInfo: string;
  officialUrl?: string;
}

export interface CategoryMeta {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  seoTitle: string;
  metaDescription: string;
  icon: 'clinic' | 'wrench' | 'bricks' | 'utensils' | 'basket' | 'home' | 'car';
}

export interface AreaMeta {
  slug: string;
  name: string;
  highlight: string;
  seoTitle: string;
  metaDescription: string;
  nearbyLandmarks: string;
}

export const SITE_CONFIG = {
  name: 'AdilabadHub.in',
  shortName: 'AdilabadHub',
  url: 'https://adilabadhub.in',
  tagline: "Adilabad's Trusted Civic Portal, Emergency Hub & Local Directory",
  city: 'Adilabad',
  state: 'Telangana',
  country: 'IN',
  postalCode: '504001',
};

export const TOURISM_DATA = rawTourism as {
  attractions: TouristAttraction[];
  stays: StayOption[];
};

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: 'doctors-clinics',
    name: 'Doctors & Clinics',
    shortName: 'Healthcare',
    tagline: 'Trusted clinics, dental care, pediatrics, and diagnostic labs.',
    seoTitle: 'Best Doctors & Clinics in Adilabad | AdilabadHub.in',
    metaDescription:
      'Find verified doctors, multi-specialty clinics, dental care, and diagnostics across Dasnapur, Vinayak Chowk, Bangariguda, Mavala, and Gunj Road in Adilabad.',
    icon: 'clinic',
  },
  {
    slug: 'electricians-plumbers',
    name: 'Electricians & Plumbers',
    shortName: 'Home Repairs',
    tagline: 'Rapid wiring, inverter, borewell motor, AC, and plumbing support.',
    seoTitle: 'Electricians & Plumbers in Adilabad — Call or WhatsApp | AdilabadHub.in',
    metaDescription:
      'Browse local electricians, plumbers, borewell motor technicians, and AC repair services across Adilabad neighborhoods with direct call and WhatsApp buttons.',
    icon: 'wrench',
  },
  {
    slug: 'hardware-construction',
    name: 'Hardware & Construction',
    shortName: 'Hardware',
    tagline: 'Cement, TMT steel, tiles, sanitary ware, and building supplies.',
    seoTitle: 'Hardware, Cement & Construction Suppliers in Adilabad | AdilabadHub.in',
    metaDescription:
      'Source cement, TMT steel bars, UPVC pipes, floor tiles, and hardware materials in Adilabad including suppliers along Bangariguda and Mavala.',
    icon: 'bricks',
  },
  {
    slug: 'restaurants-bakeries',
    name: 'Restaurants & Bakeries',
    shortName: 'Food & Bakery',
    tagline: 'Family dining, Telangana tiffins, biryani, cakes, and sweets.',
    seoTitle: 'Restaurants, Tiffins & Bakeries in Adilabad | AdilabadHub.in',
    metaDescription:
      'Discover popular family restaurants, South Indian tiffin centers, fresh bakeries, and sweet shops across Adilabad localities.',
    icon: 'utensils',
  },
  {
    slug: 'grocery-stores',
    name: 'Grocery & Daily Needs',
    shortName: 'Groceries',
    tagline: 'Kirana stores, wholesale rations, dairy, and fresh produce.',
    seoTitle: 'Grocery Stores & Kirana Shops in Adilabad | AdilabadHub.in',
    metaDescription:
      'Order daily essentials, rice bags, pulses, spices, and fresh vegetables from trusted kirana stores and supermarkets in Adilabad.',
    icon: 'basket',
  },
  {
    slug: 'rentals-pg',
    name: 'Rentals & PG',
    shortName: 'Rentals & PG',
    tagline: 'Direct-owner 1–2 BHK houses, portions, and PG rooms with zero brokerage.',
    seoTitle: 'Direct Owner Rentals, 1–2 BHK & PG in Adilabad — Zero Brokerage | AdilabadHub.in',
    metaDescription:
      'Browse verified direct-owner 1 BHK, 2 BHK family portions, and PG accommodations in Dasnapur, Vinayak Chowk, and Bangariguda with zero broker fees.',
    icon: 'home',
  },
  {
    slug: 'cabs-transport',
    name: 'Cabs & Transport',
    shortName: 'Cabs & Travel',
    tagline: 'Hyderabad/Nagpur airport cabs, local town taxis, and mini-trucks.',
    seoTitle: 'Cabs, Airport Taxis & Mini Transport in Adilabad | AdilabadHub.in',
    metaDescription:
      'Book reliable local taxis, Adilabad–Hyderabad RGIA airport cabs, Nagpur drops, and goods shifting transport across Adilabad with upfront pricing.',
    icon: 'car',
  },
];

export const AREAS: AreaMeta[] = [
  {
    slug: 'bangariguda',
    name: 'Bangariguda',
    highlight: 'Key northern gateway along the proposed 66-ft Bangariguda–Kachkanti bypass road.',
    seoTitle: 'Local Businesses & Services in Bangariguda, Adilabad | AdilabadHub.in',
    metaDescription:
      'Explore hardware suppliers, electricians, rentals, and verified local shops in Bangariguda, Adilabad — near the Bangariguda–Kachkanti bypass corridor.',
    nearbyLandmarks: 'Kachkanti Bypass Cross Road, Highway Feeder Corridor',
  },
  {
    slug: 'dasnapur',
    name: 'Dasnapur',
    highlight: 'Growing residential hub with housing board colonies, clinics, rentals, and daily marts.',
    seoTitle: 'Local Businesses & Services in Dasnapur, Adilabad | AdilabadHub.in',
    metaDescription:
      'Find multi-specialty clinics, direct-owner 2 BHK rentals, grocery marts, and neighborhood services in Dasnapur, Adilabad with direct call and WhatsApp contact.',
    nearbyLandmarks: 'Dasnapur Water Tank, Housing Board Colony',
  },
  {
    slug: 'mavala',
    name: 'Mavala',
    highlight: 'Commercial edge linking NH-44 with building depots, bakeries, cabs, and local trade.',
    seoTitle: 'Local Businesses & Services in Mavala, Adilabad | AdilabadHub.in',
    metaDescription:
      'Browse steel & tile depots, bakeries, local transport, and essential services in Mavala, Adilabad near NH-44 service road.',
    nearbyLandmarks: 'NH-44 Service Road, Mavala Checkpost, Shantinagar Corner',
  },
  {
    slug: 'vinayak-chowk',
    name: 'Vinayak Chowk',
    highlight: 'Central town junction connecting collectorate offices, airport cabs, PGs, dining, and care.',
    seoTitle: 'Local Businesses & Services at Vinayak Chowk, Adilabad | AdilabadHub.in',
    metaDescription:
      'Locate verified dental clinics, PG rooms, airport cab desks, family restaurants, and tiffin centers near Vinayak Chowk, Adilabad.',
    nearbyLandmarks: 'Bus Stand Link Road, Collectorate Link Road',
  },
  {
    slug: 'gunj-road',
    name: 'Gunj Road',
    highlight: 'Historic wholesale and retail market artery known for kirana trade and repairs.',
    seoTitle: 'Local Businesses & Services on Gunj Road, Adilabad | AdilabadHub.in',
    metaDescription:
      'Connect with wholesale kirana stores, AC & power technicians, and established merchants along Gunj Road in Adilabad.',
    nearbyLandmarks: 'Old Grain Market Gate, Main Commercial Stretch',
  },
];

export const LISTINGS: BusinessListing[] = rawListings as BusinessListing[];
export const EMERGENCY_CONTACTS: EmergencyContact[] = rawEmergency as EmergencyContact[];
export const JOBS: JobListing[] = rawJobs as JobListing[];
export const DEALS: DealOffer[] = rawDeals as DealOffer[];

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getCategoryByName(name: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.name.toLowerCase() === name.toLowerCase());
}

export function getAreaBySlug(slug: string): AreaMeta | undefined {
  return AREAS.find((a) => a.slug === slug);
}

export function getAreaByName(name: string): AreaMeta | undefined {
  return AREAS.find((a) => a.name.toLowerCase() === name.toLowerCase());
}

export function getListingsByCategory(categoryName: string): BusinessListing[] {
  return LISTINGS.filter((item) => item.category.toLowerCase() === categoryName.toLowerCase()).sort(
    (a, b) =>
      Number(b.directOwner ?? false) - Number(a.directOwner ?? false) ||
      Number(b.verified) - Number(a.verified) ||
      a.name.localeCompare(b.name),
  );
}

export function getListingsByArea(areaName: string): BusinessListing[] {
  return LISTINGS.filter((item) => item.area.toLowerCase() === areaName.toLowerCase()).sort(
    (a, b) => Number(b.verified) - Number(a.verified) || a.name.localeCompare(b.name),
  );
}

export function getFeaturedVerifiedListings(): BusinessListing[] {
  return LISTINGS.filter((item) => item.verified);
}

export function formatTelHref(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : '';
}

export function formatWhatsAppHref(listing: BusinessListing): string {
  const digits = listing.whatsapp.replace(/\D/g, '');
  if (!digits) return '';
  const prefix = listing.directOwner ? 'Direct Owner Rental Inquiry' : listing.category;
  const message = `Namaste ${listing.name}! I found your listing on ${SITE_CONFIG.name} (${prefix} in ${listing.area}). Could you share availability and details?`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function formatJobWhatsAppHref(job: JobListing): string {
  const digits = job.whatsapp.replace(/\D/g, '');
  if (!digits) return '';
  const message = `Namaste ${job.employer}! I saw the "${job.title}" job opening on ${SITE_CONFIG.name} (${job.area}). I am interested in applying — could you share interview timing?`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function formatDealWhatsAppHref(deal: DealOffer): string {
  const digits = (deal.whatsapp ?? '').replace(/\D/g, '');
  if (!digits) return deal.dealUrl ?? '/deals/';
  const message = `Namaste ${deal.store}! I want to claim the "${deal.title}" offer (${deal.discountBadge}, Code: ${deal.claimCode}) listed on ${SITE_CONFIG.name}. Is it available today?`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function getScamReportMessage(topic?: string): string {
  const detail = topic ? ` regarding "${topic}"` : '';
  return `Namaste ${SITE_CONFIG.name}! I want to report a suspected scam/fraud in Adilabad${detail} so you can alert the community:\n\nPhone/UPI/Website:\nWhat happened:\nArea/Village:`;
}

export function buildLocalBusinessJsonLd(
  listings: BusinessListing[],
  pageUrl: string,
  collectionName: string,
) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: collectionName,
        isPartOf: {
          '@type': 'WebSite',
          name: SITE_CONFIG.name,
          url: `${SITE_CONFIG.url}/`,
        },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: listings.length,
          itemListElement: listings.map((biz, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            item: {
              '@id': `${pageUrl}#${biz.id}`,
            },
          })),
        },
      },
      ...listings.map((biz) => ({
        '@type': 'LocalBusiness',
        '@id': `${pageUrl}#${biz.id}`,
        name: biz.name,
        description: biz.description,
        ...(biz.phone ? { telephone: biz.phone.replace(/\s+/g, '') } : {}),
        url: pageUrl,
        priceRange: '₹₹',
        address: {
          '@type': 'PostalAddress',
          streetAddress: biz.address,
          addressLocality: SITE_CONFIG.city,
          addressRegion: SITE_CONFIG.state,
          postalCode: SITE_CONFIG.postalCode,
          addressCountry: SITE_CONFIG.country,
        },
        areaServed: {
          '@type': 'Place',
          name: `${biz.area}, Adilabad, Telangana`,
        },
        openingHours: biz.hours,
      })),
    ],
  };
}

export function buildJobPostingJsonLd(jobs: JobListing[], pageUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': jobs.map((job) => ({
      '@type': 'JobPosting',
      '@id': `${pageUrl}#${job.id}`,
      title: job.title,
      description: `${job.description} Compensation: ${job.salary}. Hours: ${job.hours}. Zero job fee — verified local Adilabad employer.`,
      datePosted: job.postedDate,
      employmentType: 'FULL_TIME',
      hiringOrganization: {
        '@type': 'Organization',
        name: job.employer,
      },
      jobLocation: {
        '@type': 'Place',
        address: {
          '@type': 'PostalAddress',
          streetAddress: job.address,
          addressLocality: SITE_CONFIG.city,
          addressRegion: SITE_CONFIG.state,
          postalCode: SITE_CONFIG.postalCode,
          addressCountry: SITE_CONFIG.country,
        },
      },
      applicantLocationRequirements: {
        '@type': 'AdministrativeArea',
        name: 'Adilabad, Telangana',
      },
    })),
  };
}

export const SCAM_ALERTS = [
  {
    id: 'sc-01',
    severity: 'High Risk',
    title: 'Fake Adilabad Airport Land Brokers & Unapproved Layouts',
    summary:
      'Agents pushing WhatsApp flyers promising "airport-facing approved plots" or guaranteed land-doubling returns near Anukunta, Kachkanti, or Bangariguda.',
    redFlags: [
      'Demanding token cash or UPI advance before sharing survey numbers or Dharani / Bhu Bharati records.',
      'Claiming "insider maps" of the 2,009.23-acre runway buffer or 66-ft bypass alignment.',
      'No registered RERA/DTCP/Gram Panchayat layout approval number.',
    ],
    safeAction:
      'Cross-check every survey number directly at the MeeSeva / District Collectorate office and verify official land-notification status before paying a single rupee.',
  },
  {
    id: 'sc-02',
    severity: 'High Risk',
    title: 'Scheduled Area 1/70 Act Plot Traps (Agency Land)',
    summary:
      'Illegal sale agreements or "stamp-paper notarized plots" involving restricted tribal/Agency land where non-tribal transfers are strictly prohibited under the 1/70 Act.',
    redFlags: [
      'Seller offers only a ₹100 bond paper or notary agreement instead of a registered sale deed.',
      'Claims "everyone buys on GPA/agreement, registration will happen later."',
      'Refuses to confirm whether the village falls under Scheduled (Fifth Schedule) Agency limits.',
    ],
    safeAction:
      'Never buy land on bond paper. Verify village schedule status, encumbrance certificate (EC), and Pahani/title history through an independent local property lawyer.',
  },
  {
    id: 'sc-03',
    severity: 'Common Fraud',
    title: 'Fake Job Registration, ID Card & Interview Fees',
    summary:
      'Telegram/WhatsApp messages pretending to hire for airport ground staff, data entry, or local shop jobs and demanding ₹500–₹3,000 before issuing an offer letter.',
    redFlags: [
      'Asking for UPI fee for "uniform, gate pass, training kit, or refundable interview deposit."',
      'No physical shop or office address in Adilabad; only WhatsApp chat from unknown numbers.',
      'Promising unusually high salaries for freshers with zero interview.',
    ],
    safeAction:
      'Genuine employers on AdilabadHub.in never charge job seekers. Never pay registration fees — report suspicious numbers immediately.',
  },
  {
    id: 'sc-04',
    severity: 'Common Fraud',
    title: 'UPI Payment, QR Code & Advance Rental Deposit Frauds',
    summary:
      'Scammers posing as army officers, flat owners, or buyers sending "receive money" QR codes or asking for ₹2,000 "visit gate-pass" deposits before showing a rental house.',
    redFlags: [
      'Telling you to enter your UPI PIN to "receive" a refund, rent advance, or customer payment.',
      'Pressuring you to send booking money for a cheap 2 BHK before physically inspecting the flat.',
      'Sharing blurry fake Aadhaar cards or urgent transfer countdowns.',
    ],
    safeAction:
      'Remember: UPI PIN is ONLY for sending money, never receiving. Always inspect the rental property and meet the real owner in person before paying.',
  },
];

export const VERIFICATION_CHECKLIST = [
  {
    id: 'chk-1',
    title: 'Meet in person at a real Adilabad address',
    detail: 'Confirm the shop, flat, clinic, or employer physically exists before sending money.',
  },
  {
    id: 'chk-2',
    title: 'Never enter your UPI PIN to "receive" money',
    detail: 'Any QR code or collect request asking for your PIN will debit your bank account.',
  },
  {
    id: 'chk-3',
    title: 'Verify official land records & 1/70 Act status',
    detail: 'Check EC, survey numbers, and whether plots fall inside Scheduled Area or airport-notified villages.',
  },
  {
    id: 'chk-4',
    title: 'Zero fees for local job applications',
    detail: 'Walk away immediately if anyone asks for registration, uniform, or refundable interview deposits.',
  },
  {
    id: 'chk-5',
    title: 'Get a signed bill, lease, or receipt for every payment',
    detail: 'Avoid cash-only "promise slips" or unverified bond-paper property agreements.',
  },
];

export const AIRPORT_PROJECT = {
  totalAcres: '2,009.23 Acres',
  runwayLength: '9,000 ft',
  estimatedBudget: '₹2,278.14 Cr',
  notifiedVillagesCount: 7,
  bypassRoad: '66-ft Bangariguda–Kachkanti Bypass Road',
  villages: [
    {
      name: 'Anukunta',
      role: 'Notified land-acquisition boundary village',
      focus: 'Eastern perimeter & agricultural parcel consolidation',
    },
    {
      name: 'Nishanghat',
      role: 'Notified land-acquisition boundary village',
      focus: 'Approach corridor and safety buffer planning',
    },
    {
      name: 'Arli B',
      role: 'Notified land-acquisition boundary village',
      focus: 'Southern/peripheral expansion footprint',
    },
    {
      name: 'Kachkanti',
      role: 'Notified village & bypass road terminus',
      focus: 'Connects directly with the 66-ft Bangariguda–Kachkanti bypass road',
    },
    {
      name: 'Takli B',
      role: 'Notified land-acquisition boundary village',
      focus: 'Perimeter land parcel coordination for aviation facilities',
    },
    {
      name: 'Khanapur',
      role: 'Notified land-acquisition boundary village',
      focus: 'Adjacent connectivity and rural road realignment',
    },
    {
      name: 'Adilabad Village',
      role: 'Core urban-edge notified village',
      focus: 'Town-side linkage to existing civil/airfield infrastructure',
    },
  ],
  faqs: [
    {
      question: 'What is the total land area planned for the Adilabad Airport & IAF Base project?',
      answer:
        'The proposed Adilabad Airport & Indian Air Force (IAF) base expansion covers a total footprint of 2,009.23 acres across notified revenue villages on the outskirts of Adilabad town.',
    },
    {
      question: 'How long is the proposed runway at Adilabad Airport?',
      answer:
        'The project blueprint outlines a 9,000-ft runway designed to support modern defense aircraft operations alongside potential civil aviation readiness.',
    },
    {
      question: 'What is the estimated budget for the Adilabad Airport project?',
      answer:
        'The estimated project budget tracked for the Adilabad Airport & IAF Base development is ₹2,278.14 Cr, covering major land, airside, and supporting infrastructure components.',
    },
    {
      question: 'Which 7 villages are notified for the Adilabad Airport land footprint?',
      answer:
        'The 7 notified villages are Anukunta, Nishanghat, Arli B, Kachkanti, Takli B, Khanapur, and Adilabad Village. Residents and landowners should verify final survey numbers directly with the Adilabad District Collectorate.',
    },
    {
      question: 'How does the 66-ft Bangariguda–Kachkanti bypass road connect to the airport?',
      answer:
        'The planned 66-ft Bangariguda–Kachkanti bypass road creates a dedicated surface link redirecting town and heavy traffic smoothly around the expanded airfield perimeter between Bangariguda and Kachkanti.',
    },
    {
      question: 'Are these figures an official government gazette notice?',
      answer:
        'No. AdilabadHub.in compiles public infrastructure milestones for community awareness. Always verify official land notifications, compensation schedules, and road alignments with Telangana Revenue Department and Adilabad District authorities.',
    },
  ],
};

export function buildFaqJsonLd(pageUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: AIRPORT_PROJECT.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

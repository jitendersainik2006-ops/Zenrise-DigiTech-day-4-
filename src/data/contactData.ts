export const COMPANY_INFO = {
  name: 'Zenrise DigiTech Pvt. Ltd.',
  shortName: 'Zenrise DigiTech',
  tagline: 'Turning Digital Ambitions Into Measurable Growth.',
  officialWebsite: 'https://zenrisedigitech.com/',
  logoPath: 'images/zenrise-logo.jpg',
  emails: [
    {
      id: 'official-email',
      label: 'Official Email',
      sublabel: 'General Inquiries & New Projects',
      address: 'Info@ZenriseDigitech.com',
      href: 'mailto:Info@ZenriseDigitech.com',
    },
    {
      id: 'strategy-email',
      label: 'Direct Strategy',
      sublabel: 'Partnerships & Growth Consulting',
      address: 'prashanthb@zenrisedigitech.com',
      href: 'mailto:prashanthb@zenrisedigitech.com',
    },
  ],
  phone: {
    label: 'Direct Phone',
    sublabel: 'Mon – Sat · Business Hours IST',
    display: '+91 8431241600',
    href: 'tel:+918431241600',
  },
  whatsapp: {
    label: 'WhatsApp Business',
    sublabel: 'Fast Click-to-Chat Response',
    display: '+91 7981496591',
    href: 'https://wa.me/917981496591',
  },
} as const;

/**
 * Easy to update with an exact street pin/coordinates later.
 */
export const OFFICE_LOCATION = {
  cityRegion: 'Bengaluru, Karnataka, India',
  note: 'Regional headquarters & digital strategy hub. Exact street pin can be updated anytime without changing layout.',
  embedUrl:
    'https://maps.google.com/maps?q=Bengaluru%2C+Karnataka%2C+India&t=&z=12&ie=UTF8&iwloc=&output=embed',
  viewMapUrl:
    'https://www.google.com/maps/search/?api=1&query=Bengaluru%2C+Karnataka%2C+India',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Bengaluru%2C+Karnataka%2C+India',
} as const;

export const SERVICE_OPTIONS = [
  'Digital Marketing',
  'Web Development',
  'App Development',
  'UI/UX Design',
  'SEO & Organic Growth',
  'Lead Generation',
  'Google & Meta Ads',
  'Full-Stack Growth Package',
] as const;

export const BUDGET_OPTIONS = [
  'Not decided yet',
  'Under ₹50,000 / $600',
  '₹50,000 – ₹1,50,000 / $600 – $1,800',
  '₹1,50,000 – ₹5,00,000 / $1,800 – $6,000',
  '₹5,00,000+ / $6,000+ Enterprise',
] as const;

export const SERIES_PROJECTS = [
  { code: '01', label: 'About Us', note: 'Brand Story & Vision', active: false },
  { code: '02', label: 'Home', note: 'Flagship Experience', active: false },
  { code: '03', label: 'Services', note: '3D VFX Capabilities', active: false },
  { code: '04', label: 'Contact Us', note: 'Active · Physics & Wind Studio', active: true },
] as const;

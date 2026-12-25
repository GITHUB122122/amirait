// Client content, taken from the live amirait.com homepage.
export const ORIGIN = 'https://www.amirait.com';

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export const services = [
  {
    id: 'web',
    name: 'Web development',
    text: 'Creating dynamic, user friendly websites that drive business growth. Visually striking, fast and built around your brand.',
    href: `${ORIGIN}/web-development-services`,
  },
  {
    id: 'app',
    name: 'App development',
    text: 'Building innovative, scalable mobile apps for enhanced user engagement, including native Android development.',
    href: `${ORIGIN}/app-development`,
  },
  {
    id: 'marketing',
    name: 'Digital marketing',
    text: 'Result driven marketing and social media management that grows engagement and brand loyalty.',
    href: `${ORIGIN}/digital-marketing-services`,
  },
  {
    id: 'google',
    name: 'Google Ads',
    text: 'Drive instant traffic and qualified leads with goal focused Google Ads campaigns.',
    href: `${ORIGIN}/google-ads-management`,
  },
  {
    id: 'meta',
    name: 'Meta Ads',
    text: 'Reach your ideal audience on Facebook and Instagram with high converting ads.',
    href: `${ORIGIN}/meta-ads`,
  },
  {
    id: 'graphic',
    name: 'Graphic design',
    text: 'Crafting impactful, eye catching designs, from logos to campaigns, that elevate your brand identity.',
    href: `${ORIGIN}/graphic-designing`,
  },
];

export const steps = [
  { title: 'Choose a service', text: 'Browse our range of services, shaped around what each client actually needs.' },
  { title: 'Define requirements', text: 'Lay out a basic plan of what, how and where. Not sure yet? We will help you work it out.' },
  { title: 'Request a meeting', text: 'Tell us a time that suits you. We will be there.' },
  { title: 'Final solution', text: 'We share the plan, get your approval and deliver on time.' },
];

// Google reviews, quoted as published on amirait.com.
export const reviews = [
  { name: 'Céline Assaraf', when: 'a month ago', quote: 'I had an excellent experience working with Amirait web designer. Incredibly fast, efficient, and highly responsive.' },
  { name: 'Ana Silva', when: '7 months ago', quote: 'My site is now on the first page on Google, and sales have increased considerably.' },
  { name: 'Artistic World Of Leather', when: '9 months ago', quote: 'They put their heart and soul into any task taken up. Their timelines are bang on.' },
  { name: 'chris randall', when: '2 months ago', quote: 'I got my business logo created by Amirait. The quality of their work is incredible.' },
  { name: 'Aditya Chamoli', when: '6 months ago', quote: 'I had a great experience with Amirait. They helped me create my taxi service website.' },
  { name: 'Edoardo Santangelo', when: '8 months ago', quote: 'I had a fantastic experience working with Amirait to build my website.' },
];

export const contact = {
  email: 'info@amirait.com',
  phones: [
    { label: '+91 70789 80097', tel: '+917078980097' },
    { label: '+91 79065 06067', tel: '+917906506067' },
    { label: '+64 210 822 7899', tel: '+642108227899' },
  ],
  address: ['Phase 1, Saharanpur Road, Shakti Vihar', 'Majra, Dehradun, Uttarakhand 248001'],
  hours: 'Monday to Saturday, 9am to 10pm',
};

export const social = [
  { label: 'Instagram', href: 'https://www.instagram.com/amirait_global/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/104994804/' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61568080053666' },
  { label: 'X', href: 'https://x.com/AmiraitGlobal' },
];

export const policies = [
  { label: 'Privacy policy', href: `${ORIGIN}/privacy-policy` },
  { label: 'Terms and conditions', href: `${ORIGIN}/terms-conditions` },
  { label: 'Refund policy', href: `${ORIGIN}/refund-policy` },
  { label: 'Delivery and shipping', href: `${ORIGIN}/delivery-and-shipping-policy` },
];

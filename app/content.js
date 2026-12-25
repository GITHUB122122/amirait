// Client content, taken from the live amirait.com homepage.
export const ORIGIN = 'https://www.amirait.com';

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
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

// Portfolio pieces published on amirait.com/portfolio, grouped by the client named in each artwork.
export const work = [
  {
    client: 'Khadak Singh Da Dhaba',
    sector: 'Restaurant, Greater Noida',
    made: 'Festival offers and menu campaigns for social media',
    logo: { src: '/clients/khadak-singh.webp', w: 266, h: 200 },
    img: { src: '/work/khadak-raksha-bandhan.webp', w: 1100, h: 1100, alt: 'Raksha Bandhan offer poster for Khadak Singh Da Dhaba with 25% off orders above ₹499' },
    back: { src: '/work/khadak-combo-platter.webp', w: 1100, h: 1100 },
    tilt: -3,
  },
  {
    client: 'Kedari Adventure',
    sector: 'Trek and tour operator, Ukhimath',
    made: 'Tour package artwork for the Kedarnath route',
    logo: { src: '/clients/kedari-adventure.webp', w: 200, h: 200 },
    img: { src: '/work/kedari-kedarnath.webp', w: 810, h: 810, alt: 'Kedarnath Temple tour package poster for Kedari Adventure with Tungnath, Rishikesh and Manali photos' },
    tilt: 2.5,
  },
  {
    client: 'Tehri Adventure Watersports',
    sector: 'Water sports, Tehri Lake',
    made: 'Booking campaign for lakeside adventures',
    img: { src: '/work/tehri-watersports.webp', w: 1100, h: 922, alt: 'Get ready for a bumpy splashy adventure poster showing Tehri Lake floating huts' },
    tilt: -1.5,
  },
  {
    client: 'Yoga Talk',
    sector: 'Yoga studio and retreats',
    made: 'Event and retreat posters',
    logo: { src: '/clients/yogatalk.webp', w: 219, h: 58 },
    img: { src: '/work/yogatalk-inner-peace.webp', w: 1100, h: 1556, alt: 'Discover inner peace in India retreat poster for Yoga Talk featuring the Taj Mahal' },
    back: { src: '/work/yogatalk-event.webp', w: 1100, h: 1556 },
    tilt: 3,
  },
  {
    client: 'Himachal Harmony Tours',
    sector: 'Tour operator, Himachal Pradesh',
    made: 'Package promotion for a 6 night tour',
    logo: { src: '/clients/himachal-harmony.webp', w: 198, h: 200 },
    img: { src: '/work/himachal-harmony-tour.webp', w: 1100, h: 1100, alt: 'Tour and travel to Himachal poster, 6 nights 7 days from ₹12,999' },
    tilt: -2.5,
  },
  {
    client: 'Mountain Hikes India',
    sector: 'Trekking company',
    made: 'Seasonal adventure campaign',
    logo: { src: '/clients/mountain-hikes-india.webp', w: 514, h: 200 },
    img: { src: '/work/mountain-hikes-adventure.webp', w: 1100, h: 1100, alt: 'Let’s go adventure poster for Mountain Hikes India with trekkers in the Himalayas' },
    tilt: 2,
  },
];

export const brands = [
  { name: 'Khadak Singh Da Dhaba', src: '/clients/khadak-singh.webp', w: 266, h: 200 },
  { name: 'Kedari Adventure', src: '/clients/kedari-adventure.webp', w: 200, h: 200 },
  { name: 'Himachal Harmony Tours', src: '/clients/himachal-harmony.webp', w: 198, h: 200 },
  { name: 'Mountain Hikes India', src: '/clients/mountain-hikes-india.webp', w: 514, h: 200 },
  { name: 'Yoga Talk', src: '/clients/yogatalk.webp', w: 219, h: 58 },
  { name: 'Sikka', src: '/clients/sikka.webp', w: 213, h: 98 },
];

// Video testimonials hosted on amirait.com.
export const reels = [
  { name: 'Ana Silva', thumb: '/reels/ana.webp', video: `${ORIGIN}/public/assets/img/client/video/ana.mp4` },
  { name: 'Edoardo Santangelo', thumb: '/reels/edo.webp', video: `${ORIGIN}/public/assets/img/client/video/edo.mp4` },
  { name: 'Kapil', thumb: '/reels/kapil.webp', video: `${ORIGIN}/public/assets/img/client/video/kapil.mp4` },
  { name: 'Murtaza', thumb: '/reels/murtaza.webp', video: `${ORIGIN}/public/assets/img/client/video/murtaza.mp4` },
];

export const ai = [
  { name: 'AI chatbots', text: 'Chat assistants that answer customer questions around the clock and hand warm leads to your team.' },
  { name: 'Machine learning', text: 'Models trained on your own data to spot patterns and opportunities people miss.' },
  { name: 'Business automation', text: 'Follow ups, reports and data entry handled automatically, so your team can focus on clients.' },
  { name: 'Predictive analytics', text: 'Forecasts for demand, sales and customer behaviour, so you can plan ahead with confidence.' },
  { name: 'Content generation', text: 'Drafts for posts, product descriptions and campaigns, ready for your team to polish.' },
  { name: 'Custom AI solutions', text: 'Tools designed around one specific problem in your business, built and maintained by us.' },
];

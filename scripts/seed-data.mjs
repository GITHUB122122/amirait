/* The genuine content published on amirait.com before the CMS. Used only by scripts/seed.mjs. */
export const ORIGIN = 'https://www.amirait.com';

export const services = [
  {
    id: 'web',
    name: 'Web development',
    text: 'Creating dynamic, user friendly websites that drive business growth. Visually striking, fast and built around your brand.',
    slug: 'web-development-services',
    href: '/services/web-development-services',
  },
  {
    id: 'app',
    name: 'App development',
    text: 'Building innovative, scalable mobile apps for enhanced user engagement, including native Android development.',
    slug: 'app-development',
    href: '/services/app-development',
  },
  {
    id: 'marketing',
    name: 'Digital marketing',
    text: 'Result driven marketing and social media management that grows engagement and brand loyalty.',
    slug: 'digital-marketing-services',
    href: '/services/digital-marketing-services',
  },
  {
    id: 'google',
    name: 'Google Ads',
    text: 'Drive instant traffic and qualified leads with goal focused Google Ads campaigns.',
    slug: 'google-ads-management',
    href: '/services/google-ads-management',
  },
  {
    id: 'meta',
    name: 'Meta Ads',
    text: 'Reach your ideal audience on Facebook and Instagram with high converting ads.',
    slug: 'meta-ads',
    href: '/services/meta-ads',
  },
  {
    id: 'graphic',
    name: 'Graphic design',
    text: 'Crafting impactful, eye catching designs, from logos to campaigns, that elevate your brand identity.',
    slug: 'graphic-designing',
    href: '/services/graphic-designing',
  },
];

// Detail for each service, from its page on amirait.com. `scope` lists only what that page names.
export const serviceDetails = {
  web: {
    title: 'Custom web development',
    intro: 'Dynamic, responsive and fast websites that grow your digital presence. We build everything from small business sites to complex enterprise applications, combining current technologies with proven methods so your site can rank, convert and scale.',
    scope: ['Business websites', 'Enterprise web applications', 'Responsive layouts', 'Speed and performance', 'Search friendly structure'],
    work: false,
  },
  app: {
    title: 'Native and cross platform mobile apps',
    intro: 'Scalable mobile apps designed around the people who use them. We build native apps for iOS and Android, and cross platform apps when one codebase serves you better.',
    scope: ['Native iOS apps', 'Native Android apps', 'Cross platform apps', 'App store submission'],
    work: false,
  },
  marketing: {
    title: 'Social media that grows with you',
    intro: 'Strategic, engaging social campaigns built for growth. We handle everything from content creation to community management, so your brand stays present and your audience stays involved.',
    scope: ['Social media campaigns', 'Content creation', 'Community management', 'Social media management'],
    work: true,
  },
  google: {
    title: 'Performance Google Ads campaigns',
    intro: 'Precisely targeted Google Ads campaigns, set up and managed to bring qualified traffic and leads while cutting wasted spend.',
    scope: ['Search ads', 'Display ads', 'Shopping ads', 'Campaign management'],
    work: false,
  },
  meta: {
    title: 'Facebook and Instagram advertising',
    intro: 'Campaigns for Facebook and Instagram aimed at the audience you actually want, in the formats people stop to look at.',
    scope: ['Facebook ads', 'Instagram ads', 'Carousel ads', 'Video campaigns'],
    work: true,
  },
  graphic: {
    title: 'Brand identity and visual design',
    intro: 'Graphics that define a brand and keep it consistent everywhere it appears, from the logo to campaign artwork and the screens of your website or app.',
    scope: ['Logo design', 'Marketing visuals', 'Social media artwork', 'UI and UX design'],
    work: true,
  },
};

// Portfolio pieces published on amirait.com/portfolio, grouped by the client named in each artwork.
export const work = [
  {
    client: 'Khadak Singh Da Dhaba',
    slug: 'khadak-singh-da-dhaba',
    sector: 'Restaurant, Greater Noida',
    made: 'Festival offers and menu campaigns for social media',
    logo: { src: '/clients/khadak-singh.webp', w: 266, h: 200 },
    img: { src: '/work/khadak-raksha-bandhan.webp', w: 1100, h: 1100, alt: 'Raksha Bandhan offer poster for Khadak Singh Da Dhaba with 25% off orders above ₹499' },
    back: { src: '/work/khadak-combo-platter.webp', w: 1100, h: 1100 },
    more: [
      { src: '/work/khadak-combo-platter.webp', w: 1100, h: 1100, alt: 'Combo platter promotion artwork for Khadak Singh Da Dhaba' },
      { src: '/work/khadak-roll-offer.webp', w: 1100, h: 1100, alt: 'Roll offer promotion artwork for Khadak Singh Da Dhaba' },
    ],
    tilt: -3,
  },
  {
    client: 'Kedari Adventure',
    slug: 'kedari-adventure',
    sector: 'Trek and tour operator, Ukhimath',
    made: 'Tour package artwork for the Kedarnath route',
    logo: { src: '/clients/kedari-adventure.webp', w: 200, h: 200 },
    img: { src: '/work/kedari-kedarnath.webp', w: 810, h: 810, alt: 'Kedarnath Temple tour package poster for Kedari Adventure with Tungnath, Rishikesh and Manali photos' },
    tilt: 2.5,
  },
  {
    client: 'Tehri Adventure Watersports',
    slug: 'tehri-adventure-watersports',
    sector: 'Water sports, Tehri Lake',
    made: 'Booking campaign for lakeside adventures',
    img: { src: '/work/tehri-watersports.webp', w: 1100, h: 922, alt: 'Get ready for a bumpy splashy adventure poster showing Tehri Lake floating huts' },
    tilt: -1.5,
  },
  {
    client: 'Yoga Talk',
    slug: 'yoga-talk',
    sector: 'Yoga studio and retreats',
    made: 'Event and retreat posters',
    logo: { src: '/clients/yogatalk.webp', w: 219, h: 58 },
    img: { src: '/work/yogatalk-inner-peace.webp', w: 1100, h: 1556, alt: 'Discover inner peace in India retreat poster for Yoga Talk featuring the Taj Mahal' },
    back: { src: '/work/yogatalk-event.webp', w: 1100, h: 1556 },
    tilt: 3,
  },
  {
    client: 'Himachal Harmony Tours',
    slug: 'himachal-harmony-tours',
    sector: 'Tour operator, Himachal Pradesh',
    made: 'Package promotion for a 6 night tour',
    logo: { src: '/clients/himachal-harmony.webp', w: 198, h: 200 },
    img: { src: '/work/himachal-harmony-tour.webp', w: 1100, h: 1100, alt: 'Tour and travel to Himachal poster, 6 nights 7 days from ₹12,999' },
    tilt: -2.5,
  },
  {
    client: 'Mountain Hikes India',
    slug: 'mountain-hikes-india',
    sector: 'Trekking company',
    made: 'Seasonal adventure campaign',
    logo: { src: '/clients/mountain-hikes-india.webp', w: 514, h: 200 },
    img: { src: '/work/mountain-hikes-adventure.webp', w: 1100, h: 1100, alt: 'Let’s go adventure poster for Mountain Hikes India with trekkers in the Himalayas' },
    tilt: 2,
  },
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

// Google reviews published on amirait.com/testimonials. `tags` describe what each review says the client hired us for.
export const testimonials = [
  { name: 'Céline Assaraf', when: 'a month ago', tags: ['web'], quote: 'I had an excellent experience working with Amirait web designer. Incredibly fast, efficient, and highly responsive.' },
  { name: 'chris randall', when: '2 months ago', tags: ['brand'], quote: 'I got my business logo created by Amirait. The quality of their work is incredible.' },
  { name: 'Aditya Chamoli', when: '6 months ago', tags: ['web'], quote: 'I had a great experience with Amirait. They helped me create my taxi service website.' },
  { name: 'Ana Silva', when: '7 months ago', tags: ['web', 'growth'], quote: 'They are reliable, professional, and always prompt to help. My site is now on the first page on Google, and sales have increased considerably.' },
  { name: 'Edoardo Santangelo', when: '8 months ago', tags: ['web'], quote: 'The communication was smooth, the turnaround was quick, and the final result exceeded my expectations.' },
  { name: 'Artistic World Of Leather', when: '9 months ago', tags: ['growth'], quote: 'They put their heart and soul into any task taken up. Their timelines are bang on.' },
  { name: 'Rishav Jaykar', when: 'a year ago', tags: ['web'], quote: 'The team was professional, creative, and responsive throughout the process.' },
];

// Video testimonials hosted on amirait.com. `quote` is an excerpt from the same client's Google review below.
export const reels = [
  { name: 'Ana Silva', thumb: '/reels/ana.webp', video: `${ORIGIN}/public/assets/img/client/video/ana.mp4`, quote: 'My site is now on the first page on Google, and sales have increased considerably.' },
  { name: 'Edoardo Santangelo', thumb: '/reels/edo.webp', video: `${ORIGIN}/public/assets/img/client/video/edo.mp4`, quote: 'The communication was smooth, the turnaround was quick, and the final result exceeded my expectations.' },
  { name: 'Kapil', thumb: '/reels/kapil.webp', video: `${ORIGIN}/public/assets/img/client/video/kapil.mp4` },
  { name: 'Murtaza', thumb: '/reels/murtaza.webp', video: `${ORIGIN}/public/assets/img/client/video/murtaza.mp4` },
];

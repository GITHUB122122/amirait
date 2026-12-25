// Client content, taken from the live amirait.com homepage.
export const ORIGIN = 'https://www.amirait.com';

export const nav = [
  { label: 'About', href: '/about', id: 'about' },
  { label: 'Services', href: '/services', id: 'services' },
  { label: 'Work', href: '/work', id: 'work' },
  { label: 'AI services', href: '/ai-services', id: 'ai' },
  { label: 'Testimonials', href: '/testimonials', id: 'testimonials' },
  { label: 'Contact', href: '/contact', id: 'contact' },
];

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
  { label: 'Privacy policy', href: '/privacy-policy' },
  { label: 'Terms and conditions', href: '/terms-conditions' },
  { label: 'Refund policy', href: '/refund-policy' },
  { label: 'Delivery and shipping', href: '/delivery-and-shipping-policy' },
];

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

/* ---------- Inner pages. Copy follows amirait.com and ai.amirait.com; nothing here is invented. ---------- */

export const company = {
  legal: 'Dev Rise Global Technologies Private Limited',
  supportEmail: 'support@amirait.com',
  maps: 'https://www.google.com/maps/search/?api=1&query=Amirait%2C+Saharanpur+Road%2C+Shakti+Vihar%2C+Majra%2C+Dehradun%2C+Uttarakhand+248001',
  googleReviews: 'https://www.google.com/search?q=Amirait+Reviews',
  rating: { score: '4.6', count: 24 },
};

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

// Listed on amirait.com/about-us alongside the six main services.
export const moreCapabilities = ['Video editing', 'Business growth consultancy', 'Cloud services', 'IoT services', 'Product development'];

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
export const testimonialTags = [
  { id: 'all', label: 'All reviews' },
  { id: 'web', label: 'Websites' },
  { id: 'brand', label: 'Branding' },
  { id: 'growth', label: 'Search and growth' },
];

// ai.amirait.com
export const aiSite = {
  url: 'https://ai.amirait.com/',
  groups: [
    {
      name: 'Conversation',
      items: [
        ['AI chatbots', 'Conversational chatbots for your website, WhatsApp and apps.'],
        ['Custom AI assistants', 'Assistants trained on your company data, tone and processes.'],
        ['AI customer support', 'Support around the clock that hands complex questions to your staff.'],
        ['AI knowledge base', 'Your documents turned into a knowledge base people can search and talk to.'],
      ],
    },
    {
      name: 'Automation',
      items: [
        ['AI automation', 'Approvals, reporting and data entry handled by AI agents.'],
        ['AI workflow automation', 'Multi step workflows that connect the tools you already use.'],
        ['Document AI', 'Contracts, invoices and reports extracted, summarised and classified.'],
      ],
    },
    {
      name: 'Integration',
      items: [
        ['Generative AI integration', 'Text, image and code generation inside your existing products.'],
        ['LLM integration', 'Secure APIs, fine tuning and retrieval augmented architecture.'],
        ['OpenAI integration', 'GPT powered chat, generation and embeddings.'],
        ['Claude AI integration', 'Anthropic Claude models for tasks that need careful reasoning.'],
        ['Gemini AI integration', 'Google Gemini for multimodal features.'],
        ['AI API development', 'Secure, documented APIs for internal teams or partners.'],
      ],
    },
    {
      name: 'Strategy',
      items: [
        ['Prompt engineering', 'Prompts refined for accuracy, consistency and safety.'],
        ['AI consulting', 'An adoption roadmap built around return on investment.'],
      ],
    },
  ],
  solutions: ['AI sales assistant', 'HR assistant', 'Customer support AI', 'Healthcare AI', 'Education AI', 'Legal AI', 'Finance AI', 'Marketing AI', 'Content generation AI', 'AI email assistant', 'Voice AI'],
  process: [
    ['Discovery', 'Understand the business and where AI can help.'],
    ['Requirements', 'Agree what the solution must do and how success is measured.'],
    ['Prompt engineering', 'Shape the instructions that guide the model.'],
    ['Data preparation', 'Clean and structure the data the system relies on.'],
    ['Model selection', 'Choose the model that balances accuracy, cost and privacy.'],
    ['Development', 'Build the solution and connect it to your systems.'],
    ['Testing', 'Check answers, edge cases and safety before launch.'],
    ['Deployment', 'Release it to your team or customers.'],
    ['Maintenance', 'Monitor, tune and update it after launch.'],
  ],
  why: ['Experienced developers', 'Business focused AI, mapped to measurable outcomes', 'Secure data handling with encrypted pipelines and strict access controls', 'Scalable architecture', 'Fast deployment', 'Support around the clock', 'Custom AI development', 'Affordable pricing'],
  stack: ['Laravel', 'Python', 'FastAPI', 'Node.js', 'OpenAI', 'Claude', 'Gemini', 'Llama', 'Mistral', 'DeepSeek', 'LangChain', 'LlamaIndex', 'Pinecone', 'ChromaDB', 'Qdrant', 'Redis', 'Docker', 'PostgreSQL', 'MySQL'],
  faq: [
    ['What is generative AI and how can it help my business?', 'Generative AI creates new content instead of retrieving prewritten answers. It can draft content, hold conversations with customers and support decisions in real time.'],
    ['How long does it take to build an AI solution?', 'A focused chatbot or assistant can launch in 2 to 4 weeks. Complex automation or integrations across several systems take 6 to 10 weeks. Every project is scoped up front.'],
    ['Which AI models do you work with?', 'We are model agnostic and work with OpenAI, Claude, Gemini, Llama, Mistral and DeepSeek, among others. We recommend a model based on accuracy, cost and privacy.'],
    ['Is my business data safe?', 'Data is encrypted in transit and at rest, API access is scoped, and retention policies are clear. Sensitive data can stay inside your own infrastructure.'],
    ['Can it work with the software we already use?', 'Yes. We connect AI to your CRM, helpdesk, ERP, website or internal tools.'],
    ['Do we need technical knowledge to use it?', 'No. Solutions come with a business friendly interface, documentation and onboarding.'],
    ['How much does it cost?', 'It depends on scope. We offer fixed scope projects or ongoing retainers, with a clear quote after a free consultation.'],
    ['Do you support the solution after launch?', 'Post launch monitoring is included. Maintenance plans cover performance tuning, model updates and support around the clock.'],
  ],
};

// Policies published on amirait.com, kept close to the original wording.
export const policyDocs = {
  'privacy-policy': {
    title: 'Privacy policy',
    effective: '29 November 2024',
    intro: 'Amirait, a brand of Dev Rise Global Technologies Private Limited, values your trust and protects your personal data. This policy explains what we collect, how we use and share it, and the rights you have.',
    sections: [
      ['Information we collect', ['Personal information you give us when you contact us or use our services, such as your name, email address, phone number, company name and payment information.', 'Technical information collected automatically, such as browser type, IP address, device information, pages visited, time spent on the site and referring links.', 'We use cookies and similar technologies to improve and personalise your experience.']],
      ['How we use your information', ['We use your information only for the purpose it was collected: to deliver the services you request, such as website and app development or digital marketing, to improve your experience, to keep internal records and to send important updates.', 'We send newsletters or promotions only if you opt in.', 'We also use it to issue invoices, process payments, answer support queries and meet legal obligations.']],
      ['Sharing and disclosure', ['We never sell or rent your personal data.', 'We share it with service providers, such as hosting, payment and email providers, only where that is needed to deliver our services.', 'We disclose information to law enforcement or regulators when the law requires it, for example under a court order or government request.']],
      ['Data protection and security', ['We protect your data against unauthorised access, alteration or destruction with encrypted communication, firewalls, secured servers and access controls.', 'No method of transmission or storage is completely secure, so we cannot guarantee absolute protection.']],
      ['Your rights', ['You can ask to access, correct or delete your personal data.', 'You can withdraw consent at any time for processing that is not essential, such as marketing.', 'Send requests to support@amirait.com.']],
      ['Data retention', ['We keep personal data only as long as it is needed for its purpose, including legal, contractual and accounting requirements. After that it is securely deleted or anonymised.']],
      ['Third party links', ['Our site may link to other websites. We are not responsible for their content or privacy practices, so please review their policies before sharing personal data with them.']],
      ['Changes to this policy', ['We may update this policy from time to time. The latest version is always published on this page.']],
      ['Contact', ['For any privacy question, email support@amirait.com or call +91 70789 80097.']],
    ],
  },
  'terms-conditions': {
    title: 'Terms and conditions',
    effective: '29 November 2025',
    intro: 'These terms form the agreement between you, the client, and Dev Rise Global Technologies Private Limited, trading as Amirait. By using our website or services you agree to them.',
    sections: [
      ['Services provided', ['We provide website design and development, mobile app development, social media management, SEO, UI and UX design and business automation tools.', 'The exact scope of each project is set out in a separate agreement or proposal before work begins.']],
      ['Client responsibilities', ['You agree to give timely feedback, provide the resources we need, such as text, images and login details, and give approvals when they are due.', 'You confirm that the materials you provide do not infringe anyone else’s intellectual property.']],
      ['Project timeline', ['We aim to deliver within the agreed timeline. Timelines can change because of scope changes, client delays or unforeseen events, and we will tell you about any adjustment as early as possible.']],
      ['Payment terms', ['Payment terms are set out in each project proposal. Most projects need a deposit to begin, with the balance paid at milestones or on completion.', 'Late payment may pause work.', 'Payments are non refundable once deliverables are approved, unless a written agreement says otherwise.']],
      ['Intellectual property', ['We own the materials, code and designs until the project is paid in full. After full payment, you own the final project deliverables.', 'We may show the work in our portfolio unless you ask us not to.']],
      ['Confidentiality', ['We keep your business information, login details and other sensitive data confidential, and we ask you to do the same with our processes, pricing and proposals.', 'We can sign a separate non disclosure agreement on request.']],
      ['Limitation of liability', ['We are not liable for indirect, incidental or consequential losses, including loss of data, revenue or business opportunities.', 'Our total liability will never exceed the amount paid for the project.']],
      ['Termination', ['Either party may end the agreement with written notice. If you end a project after work has started, no refund is issued.', 'We may end a project in cases of non cooperation, breach of these terms or non payment.']],
      ['Governing law', ['These terms are governed by the laws of the Republic of India. The courts of Dehradun, Uttarakhand have exclusive jurisdiction.']],
    ],
  },
  'refund-policy': {
    title: 'Refund and cancellation policy',
    effective: '29 November 2025',
    intro: 'We aim for every client to be fully satisfied. This policy explains when a cancellation or refund is possible. Read it together with our terms and conditions.',
    sections: [
      ['Before work starts', ['If you cancel before the project starts, we refund you in full, minus any processing fees, as long as no resources have been allocated and no costs incurred.', 'This cancellation window lasts up to 4 days from project onboarding.']],
      ['During a project', ['We do not refund projects discontinued part way, because resources and effort have already been committed.', 'You may stop at the current stage and you will not be charged for future phases that have not started.']],
      ['After delivery', ['There are no refunds once a project is completed and transferred to your server. You review and approve the work before the project closes.']],
      ['Costs that are never refundable', ['Third party plugins, domains and licences.', 'Time spent on research, strategy and consultations.', 'Development or design work that has already been delivered.']],
      ['Cancellation by Amirait', ['We may cancel a project for continued lack of communication, non payment, abusive behaviour or breach of contract. We will notify you formally.', 'Any eligible refund is calculated from the work completed and administrative costs incurred up to cancellation.']],
      ['Disputes', ['We try to resolve every dispute amicably, so please contact our support team first. Disputes that cannot be resolved fall under the jurisdiction of Dehradun, Uttarakhand, India.']],
    ],
  },
  'delivery-and-shipping-policy': {
    title: 'Delivery and shipping policy',
    effective: '29 November 2025',
    intro: 'We provide digital services, so every project is delivered electronically. We do not ship physical goods.',
    sections: [
      ['What we deliver', ['Website files, app builds, marketing content and reports.', 'Depending on the service, we share them through Google Drive, Dropbox, GitHub, a server to server transfer or email.']],
      ['Delivery timeframes', ['We aim to deliver within the timeframe in your initial agreement. Timelines depend on the project’s complexity, how quickly feedback arrives and the number of revisions. Changes to scope may move the schedule.']],
      ['Deployment and handover', ['After final approval and payment, we transfer the project files and the credentials you need.', 'Websites can be moved to your live server. Mobile apps are submitted to the Google Play Store or Apple App Store through your own developer account, where that applies.']],
      ['Support after delivery', ['Every project includes limited free support for 7 to 30 days after delivery, depending on its size and scope. It covers bugs and technical issues found in that period.', 'Ongoing maintenance, updates and new features need a separate support and maintenance agreement.']],
    ],
  },
};

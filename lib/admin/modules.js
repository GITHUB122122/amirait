/*
  One definition per admin module. The list, editor, server validation and the
  Mongoose models all read from here, so a field is only ever described once.
  Safe to import from client components: nothing here is secret.

  Field types: text, slug, email, url, textarea, lines, checks, select, bool, image, images, upload
  `required` fields may stay empty in a draft and are enforced when publishing.
*/
const CONTENT = [
  { id: 'draft', label: 'Draft' },
  { id: 'published', label: 'Published' },
];
const ENQUIRY = [
  { id: 'new', label: 'New' },
  { id: 'open', label: 'In progress' },
  { id: 'closed', label: 'Closed' },
];

export const modules = {
  projects: {
    label: 'Projects', one: 'project', model: 'Project',
    intro: 'Client work shown on the Work page and the homepage.',
    title: 'client', sub: 'sector', thumb: 'cover', sortable: true, states: CONTENT,
    fields: [
      { name: 'client', label: 'Client name', type: 'text', required: true, max: 120 },
      { name: 'slug', label: 'Page address', type: 'slug', from: 'client', prefix: '/work/', required: true, max: 120 },
      { name: 'sector', label: 'Sector and place', type: 'text', required: true, max: 160, help: 'For example: Restaurant, Greater Noida' },
      { name: 'made', label: 'What we made', type: 'textarea', rows: 2, required: true, max: 300 },
      { name: 'cover', label: 'Main artwork', type: 'image', altField: 'coverAlt', required: true },
      { name: 'coverAlt', label: 'Main artwork description', type: 'text', required: true, max: 240, help: 'Read aloud to people who cannot see the image.' },
      { name: 'back', label: 'Print behind the main artwork', type: 'image', help: 'Peeks out from behind on the homepage.' },
      { name: 'gallery', label: 'More artwork', type: 'images', maxItems: 12, help: 'Shown on the project page and the light table.' },
      { name: 'logo', label: 'Client logo', type: 'image' },
    ],
  },
  'video-testimonials': {
    label: 'Video testimonials', one: 'video testimonial', model: 'VideoTestimonial',
    intro: 'Clients on camera, shown on the Testimonials page and the homepage.',
    title: 'name', sub: 'video', thumb: 'thumb', sortable: true, states: CONTENT,
    fields: [
      { name: 'name', label: 'Client name', type: 'text', required: true, max: 120 },
      { name: 'video', label: 'Video link', type: 'url', required: true, max: 600, help: 'A direct https link to an MP4 file.' },
      { name: 'thumb', label: 'Cover frame', type: 'image', required: true, help: 'Portrait images fit best.' },
      { name: 'role', label: 'Company or role', type: 'text', max: 120 },
      { name: 'quote', label: 'Line from their Google review', type: 'textarea', rows: 3, max: 240, help: 'Shown beside the video. Quote the client word for word.' },
    ],
  },
  reviews: {
    label: 'Reviews', one: 'review', model: 'Review',
    intro: 'Written Google reviews. Quote clients word for word.',
    title: 'name', sub: 'quote', sortable: true, states: CONTENT,
    fields: [
      { name: 'name', label: 'Reviewer name', type: 'text', required: true, max: 120 },
      { name: 'quote', label: 'Review', type: 'textarea', rows: 5, required: true, max: 1200 },
      { name: 'when', label: 'When it was left', type: 'text', required: true, max: 60, help: 'As Google shows it, for example: 2 months ago' },
      { name: 'tags', label: 'What the client hired us for', type: 'checks', options: [
        { id: 'web', label: 'Websites' },
        { id: 'brand', label: 'Branding' },
        { id: 'growth', label: 'Search and growth' },
      ] },
      { name: 'showHome', label: 'Show on the homepage', type: 'bool' },
      { name: 'homeQuote', label: 'Line for the homepage', type: 'textarea', rows: 2, max: 240, help: 'A shorter line from the same review, word for word. Leave empty to use the full review.' },
    ],
  },
  services: {
    label: 'Services', one: 'service', model: 'Service',
    intro: 'What Amirait offers, each with its own page.',
    title: 'name', sub: 'summary', sortable: true, states: CONTENT,
    fields: [
      { name: 'name', label: 'Service name', type: 'text', required: true, max: 120 },
      { name: 'slug', label: 'Page address', type: 'slug', from: 'name', prefix: '/services/', required: true, max: 120 },
      { name: 'summary', label: 'Short summary', type: 'textarea', rows: 3, required: true, max: 300, help: 'Used in lists and on the homepage.' },
      { name: 'title', label: 'Page heading', type: 'text', required: true, max: 160 },
      { name: 'intro', label: 'Page introduction', type: 'textarea', rows: 6, required: true, max: 1200 },
      { name: 'scope', label: 'What is included', type: 'lines', rows: 6, required: true, max: 120, maxItems: 20, help: 'One item per line.' },
      { name: 'sketch', label: 'Line drawing', type: 'select', required: true, options: [
        { id: 'web', label: 'Browser window' },
        { id: 'app', label: 'Phone' },
        { id: 'marketing', label: 'Growth chart' },
        { id: 'google', label: 'Search results' },
        { id: 'meta', label: 'Social post' },
        { id: 'graphic', label: 'Compass drawing' },
      ] },
      { name: 'showWork', label: 'Show related client work on this page', type: 'bool' },
    ],
  },
  media: {
    label: 'Media library', one: 'image', model: 'Media',
    intro: 'Images available to projects and video covers. Drafts stay out of the picker.',
    title: 'name', sub: 'alt', thumb: 'src', sheet: true, states: CONTENT,
    fields: [
      { name: 'src', label: 'Image file', type: 'upload', required: true, max: 200 },
      { name: 'name', label: 'File name', type: 'text', required: true, max: 160 },
      { name: 'alt', label: 'Description', type: 'text', required: true, max: 240, help: 'Say what the image shows. Used as alternative text.' },
    ],
  },
  enquiries: {
    label: 'Enquiries', one: 'enquiry', model: 'Enquiry',
    intro: 'Messages from the website, plus any you log from calls or email.',
    title: 'name', sub: 'message', states: ENQUIRY,
    fields: [
      { name: 'name', label: 'Name', type: 'text', required: true, max: 120 },
      { name: 'email', label: 'Email', type: 'email', max: 200 },
      { name: 'phone', label: 'Phone', type: 'text', max: 40 },
      { name: 'services', label: 'Interested in', type: 'lines', rows: 2, max: 120, maxItems: 20, help: 'One service per line.' },
      { name: 'message', label: 'Message', type: 'textarea', rows: 6, required: true, max: 4000 },
      { name: 'notes', label: 'Team notes', type: 'textarea', rows: 4, max: 4000, help: 'Only visible in the admin.' },
    ],
  },
};

export const moduleKeys = Object.keys(modules);
export const getModule = (key) => (Object.hasOwn(modules, key) ? { key, ...modules[key] } : null);
export const isContent = (mod) => mod.states === CONTENT;
export const isList = (field) => ['lines', 'checks', 'images'].includes(field.type);
export const emptyValue = (field) => (isList(field) ? [] : field.type === 'bool' ? false : '');
export const blank = (mod) => ({
  ...Object.fromEntries(mod.fields.map((f) => [f.name, emptyValue(f)])),
  status: mod.states[0].id,
});
export const slugify = (s) =>
  s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Fixed to Dehradun time so server and browser always print the same string.
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(new Date(iso).getTime() + 330 * 60000);
  const h = d.getUTCHours();
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}, ${h % 12 || 12}:${String(d.getUTCMinutes()).padStart(2, '0')}${h < 12 ? 'am' : 'pm'}`;
}

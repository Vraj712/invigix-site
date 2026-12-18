// Business details live here. Change them once and the whole site updates.
export const SITE = {
  name: 'VisionTech',
  url: 'https://visiontech-site.vercel.app',
  // Add an email address here when you have one, for example 'hello@yourdomain.com'.
  email: '',
  // Shown on the Privacy and Terms pages. Use the real legal name and business address.
  owner: '',
  address: '',
  registration: '', // company or VAT number, once there is one
  lines: [
    { id: 'malta', place: 'Malta', label: '+356 9979 4792', e164: '35699794792' },
    { id: 'india', place: 'India', label: '+91 63533 36958', e164: '916353336958' },
  ],
}

export const waLink = (line, text = 'Hello VisionTech, I have a project in mind.') =>
  `https://wa.me/${line.e164}?text=${encodeURIComponent(text)}`

export const SERVICES = [
  { id: 'web', name: 'Websites', body: 'A site designed around your business, quick to load and easy to use on any phone.' },
  { id: 'store', name: 'Online stores', body: 'Product pages, cart and checkout that make buying simple.' },
  { id: 'search', name: 'Search visibility', body: 'Page structure, speed and wording that help people find you on Google.' },
  { id: 'grow', name: 'Digital marketing', body: 'Campaigns and content that bring the right visitors.' },
  { id: 'app', name: 'Product design and development', body: 'From a first sketch to working software your customers can use.' },
]

export const STEPS = [
  { name: 'Talk', body: 'Tell us what you do, who you serve and what is not working today.' },
  { name: 'Plan', body: 'We agree the pages, the message and the price before building starts.' },
  { name: 'Build', body: 'You see the site as it takes shape and tell us what to change.' },
  { name: 'Launch', body: 'We put it online, check it on real screens and show you how it works.' },
]

export const FAQ = [
  ['How much does a website cost?', 'It depends on the number of pages and the features you need. Use the planner on this page to send us your idea, and we will reply with a price for it.'],
  ['What should I prepare before we start?', 'Your logo if you have one, a few photos, your contact details and a short list of what you sell or offer. If something is missing, we can plan around it.'],
  ['Do I need my own web address?', 'It helps customers remember and trust you. You rent the address each year from a domain company. We can help you choose one and connect it.'],
  ['Can you improve a website I already have?', 'Yes. Send us the link on WhatsApp and tell us what bothers you about it.'],
]

// Real client work only. Add a project once the client has agreed to be shown here.
// The "Our work" section and its menu link appear by themselves when this list is not empty.
// Example:
// { name: 'Smith Roofing', place: 'Leeds, UK', kind: 'Business website', status: 'In progress', url: '', image: '/work/smith.webp' },
export const PROJECTS = []

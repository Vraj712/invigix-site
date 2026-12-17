// Business details live here. Change them once and the whole site updates.
export const SITE = {
  name: 'VisionTech',
  url: 'https://visiontech-site.vercel.app',
  // Add an email address here when you have one, for example 'hello@yourdomain.com'.
  email: '',
  lines: [
    { id: 'malta', place: 'Malta', label: '+356 9979 4792', e164: '35699794792' },
    { id: 'india', place: 'India', label: '+91 63533 36958', e164: '916353336958' },
  ],
}

export const waLink = (line, text = 'Hello VisionTech, I have a project in mind.') =>
  `https://wa.me/${line.e164}?text=${encodeURIComponent(text)}`

// Ordered like an eye chart: the biggest line first.
export const SERVICES = [
  { name: 'Websites', body: 'Designed for your business and built to load quickly and work on every phone.' },
  { name: 'Online stores', body: 'Product pages, cart and checkout that make buying feel simple.' },
  { name: 'Search visibility', body: 'Page structure, speed and wording that help people find you on Google.' },
  { name: 'Digital marketing', body: 'Campaigns and content that bring the right visitors to your site.' },
  { name: 'Product design and development', body: 'From a first sketch to working software your customers can use.' },
]

export const STEPS = [
  { name: 'Talk', body: 'Tell us what you do, who you serve and what is not working today.' },
  { name: 'Plan', body: 'We agree the pages, the message and the price before any building starts.' },
  { name: 'Build', body: 'You see the site as it takes shape and tell us what to change.' },
  { name: 'Launch', body: 'We put it online, check it on real screens and show you how it works.' },
]

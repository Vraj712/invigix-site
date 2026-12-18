// Writes finished pages as HTML, so search engines and slow phones get real text
// instead of an empty page. Privacy, Terms and 404 need no JavaScript at all.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const { render, renderLegal } = await import('../dist-ssr/entry-server.js')
const html = readFileSync('dist/index.html', 'utf8')
const swap = (text, from, to) => {
  const next = text.replace(from, () => to)
  if (next === text) throw new Error(`Not found in dist/index.html: ${from}`)
  return next
}
const slot = '<div id="root"></div>'
writeFileSync('dist/index.html', swap(html, slot, `<div id="root">${render()}</div>`))

const base = html.match(/rel="canonical" href="([^"]+)"/)[1]
const PAGES = {
  privacy: ['Privacy policy', 'What personal information VisionTech receives, why we use it and your rights.'],
  terms: ['Website terms', 'The terms for using the VisionTech website.'],
  404: ['Page not found', 'This page does not exist.'],
}
for (const [page, [title, text]] of Object.entries(PAGES)) {
  let out = swap(html, slot, `<div id="root">${renderLegal(page)}</div>`)
  out = swap(out, /<title>.*?<\/title>/, `<title>${title} | VisionTech</title>`)
  out = swap(out, /(?<=name="description" content=")[^"]*/, text)
  out = swap(out, /(?<=property="og:title" content=")[^"]*/, `${title} | VisionTech`)
  out = swap(out, /(?<=property="og:description" content=")[^"]*/, text)
  out = swap(out, /\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, '')
  out = swap(out, /\s*<script type="module"[\s\S]*?<\/script>/, '')
  out = out.replace(/\s*<link rel="modulepreload"[^>]*>/g, '')
  if (page === '404') {
    out = swap(out, /\s*<link rel="canonical"[^>]*>/, '\n    <meta name="robots" content="noindex" />')
    writeFileSync('dist/404.html', out)
  } else {
    out = out.replaceAll(`"${base}"`, `"${base}${page}"`)
    mkdirSync(`dist/${page}`, { recursive: true })
    writeFileSync(`dist/${page}/index.html`, out)
  }
}
console.log('Prerendered home, privacy, terms and 404')

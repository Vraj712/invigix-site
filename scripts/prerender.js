// Writes the finished page into index.html, so search engines and slow phones
// get real text instead of an empty page.
import { readFileSync, writeFileSync } from 'node:fs'

const { render } = await import('../dist-ssr/entry-server.js')
const html = readFileSync('dist/index.html', 'utf8')
const slot = '<div id="root"></div>'
if (!html.includes(slot)) throw new Error('Root element not found in dist/index.html')
writeFileSync('dist/index.html', html.replace(slot, () => `<div id="root">${render()}</div>`))
console.log('Prerendered dist/index.html')

import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const root = process.cwd()
const dist = resolve('dist')
const publicUrl = process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined

if (publicUrl) {
  if (!['http:', 'https:'].includes(publicUrl.protocol) || publicUrl.search || publicUrl.hash || publicUrl.username || publicUrl.password) {
    throw new Error('SITE_URL должен содержать публичный HTTP(S)-адрес без параметров, хеша и учётных данных')
  }
  publicUrl.pathname = publicUrl.pathname.replace(/\/?$/, '/')
}

function escapeMarkup(value) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
  return value.replace(/[&<>"']/g, (character) => entities[character])
}

function searchMetadata(html) {
  if (!publicUrl) return ''

  const title = html.match(/<title>([^<]+)<\/title>/)[1]
  const description = html.match(/<meta name="description" content="([^"]+)">/)[1]
  const image = new URL('works/nymph-1.jpg', publicUrl).href
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Галерея «Загляденье»',
    url: publicUrl.href,
    description,
    inLanguage: 'ru',
  }

  return [
    `<link rel="canonical" href="${escapeMarkup(publicUrl.href)}">`,
    '<meta property="og:type" content="website">',
    '<meta property="og:locale" content="ru_RU">',
    '<meta property="og:site_name" content="Галерея «Загляденье»">',
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${escapeMarkup(publicUrl.href)}">`,
    `<meta property="og:image" content="${escapeMarkup(image)}">`,
    '<meta property="og:image:width" content="773">',
    '<meta property="og:image:height" content="1085">',
    '<meta property="og:image:alt" content="Картина «Нимфа» под ультрафиолетом">',
    `<script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`,
  ].join('\n    ')
}

async function writeCrawlerFiles() {
  if (!publicUrl) return

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${escapeMarkup(publicUrl.href)}</loc></url>\n</urlset>\n`
  await writeFile(join(dist, 'sitemap.xml'), sitemap)

  if (publicUrl.pathname === '/') {
    await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml', publicUrl).href}\n`)
  }
}

await build()

const prerender = await mkdtemp(join(root, '.prerender-'))
if (dirname(prerender) !== root) throw new Error('Каталог предварительного рендера должен находиться в проекте')
try {
  await build({ build: { ssr: 'src/server.js', outDir: prerender, copyPublicDir: false } })
  const { render } = await import(pathToFileURL(join(prerender, 'server.js')).href)
  const index = join(dist, 'index.html')
  const html = await readFile(index, 'utf8')
  const rendered = await render()
  await writeFile(index, html.replace('<!--seo-->', () => searchMetadata(html)).replace('<!--app-->', () => rendered))
  await writeCrawlerFiles()
} finally {
  await rm(prerender, { recursive: true, force: true })
}

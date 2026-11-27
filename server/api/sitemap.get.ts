import { setHeader } from 'h3'
import { listVillas } from '../features/villas'

const locales = ['en', 'id'] as const

function escapeXml(value: string) {
  return value.replace(/[<>&"']/g, (char) => ({
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    '"': '&quot;',
    "'": '&apos;'
  })[char] ?? char)
}

function imageLoc(siteUrl: string, url: string) {
  return url.startsWith('http') ? url : `${siteUrl}${url}`
}

function urlEntry(location: string, alternates: string[], images: string[]) {
  const entries = images.map((url) => `<image:image><image:loc>${escapeXml(url)}</image:loc></image:image>`)
  return `<url><loc>${escapeXml(location)}</loc>${alternates.join('')}${entries.join('')}</url>`
}

export default defineEventHandler(async (event) => {
  const siteUrl = String(useRuntimeConfig(event).public.siteUrl).replace(/\/$/, '')
  const villas = await listVillas('en')
  const paths = ['', '/villas', ...villas.map((villa) => `/villas/${villa.slug}`)]
  const entries = locales.flatMap((locale) => paths.map((path) => {
    const alternates = locales.map((alternate) => `<xhtml:link rel="alternate" hreflang="${alternate}" href="${escapeXml(`${siteUrl}/${alternate}${path}`)}"/>`)
    const villa = villas.find((item) => path === `/villas/${item.slug}`)
    const image = villa?.heroImage?.url ?? (path ? undefined : '/images/og-default.png')
    const images = image ? [imageLoc(siteUrl, image)] : []
    return urlEntry(`${siteUrl}/${locale}${path}`, alternates, images)
  }))

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${entries.join('')}</urlset>`
})

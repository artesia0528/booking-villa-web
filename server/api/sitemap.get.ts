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

function urlEntry(location: string, alternates: string[]) {
  return `<url><loc>${escapeXml(location)}</loc>${alternates.join('')}</url>`
}

export default defineEventHandler(async (event) => {
  const siteUrl = String(useRuntimeConfig(event).public.siteUrl).replace(/\/$/, '')
  const villas = await listVillas('en')
  const paths = ['', '/villas', ...villas.map((villa) => `/villas/${villa.slug}`)]
  const entries = locales.flatMap((locale) => paths.map((path) => {
    const alternates = locales.map((alternate) => `<xhtml:link rel="alternate" hreflang="${alternate}" href="${escapeXml(`${siteUrl}/${alternate}${path}`)}"/>`)
    return urlEntry(`${siteUrl}/${locale}${path}`, alternates)
  }))

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries.join('')}</urlset>`
})

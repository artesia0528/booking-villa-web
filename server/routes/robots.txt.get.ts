import { setHeader } from 'h3'

export default defineEventHandler((event) => {
  const siteUrl = String(useRuntimeConfig(event).public.siteUrl).replace(/\/$/, '')
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return `User-Agent: *\nAllow: /\nAllow: /api/sitemap\nDisallow: /admin\nDisallow: /api/\nSitemap: ${siteUrl}/api/sitemap\n`
})

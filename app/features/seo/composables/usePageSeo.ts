import { computed, toValue, type MaybeRefOrGetter } from 'vue'
import type { LocaleCode } from '#shared/types'

export function usePageSeo(
  title: MaybeRefOrGetter<string>,
  description: MaybeRefOrGetter<string>,
  options: {
    image?: MaybeRefOrGetter<string | null | undefined>
    noindex?: boolean
  } = {}
) {
  const config = useRuntimeConfig()
  const route = useRoute()
  const switchLocalePath = useSwitchLocalePath()
  const { locale, locales } = useI18n()
  const siteUrl = String(config.public.siteUrl).replace(/\/$/, '')
  const pageTitle = computed(() => toValue(title))
  const pageDescription = computed(() => toValue(description))
  const canonical = computed(() => `${siteUrl}${route.path}`)

  const alternatePaths = computed(() => locales.value.map((item) => {
    const code = String(item.code) as LocaleCode
    return { code, path: switchLocalePath(code) ?? route.path }
  }))

  const links = computed(() => [
    { rel: 'canonical' as const, href: canonical.value },
    ...alternatePaths.value.map(({ code, path }) => ({
      rel: 'alternate' as const,
      hreflang: code,
      href: `${siteUrl}${path}`
    })),
    {
      rel: 'alternate' as const,
      hreflang: 'x-default' as const,
      href: `${siteUrl}${alternatePaths.value[0]?.path ?? route.path}`
    },
    { rel: 'sitemap' as const, href: `${siteUrl}/api/sitemap`, type: 'application/xml' as const }
  ])

  const socialImage = computed(() => {
    const image = options.image ? toValue(options.image) : null
    const source = image || '/images/og-default.png'
    return source.startsWith('http') ? source : `${siteUrl}${source}`
  })

  useSeoMeta({
    title: pageTitle,
    description: pageDescription,
    ogTitle: pageTitle,
    ogDescription: pageDescription,
    ogLocale: locale,
    ogImage: socialImage,
    ogImageWidth: '1200',
    ogImageHeight: '630',
    ogImageAlt: pageTitle,
    twitterCard: 'summary_large_image',
    twitterImage: socialImage,
    robots: options.noindex ? 'noindex, nofollow' : 'index, follow'
  })

  useHead({ link: links })
}

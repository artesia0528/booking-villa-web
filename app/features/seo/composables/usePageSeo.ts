import { computed, toValue, type MaybeRefOrGetter } from 'vue'
import type { LocaleCode } from '#shared/types'

export function usePageSeo(title: MaybeRefOrGetter<string>, description: MaybeRefOrGetter<string>) {
  const config = useRuntimeConfig()
  const route = useRoute()
  const switchLocalePath = useSwitchLocalePath()
  const localePath = useLocalePath()
  const { locale, locales } = useI18n()
  const siteUrl = String(config.public.siteUrl).replace(/\/$/, '')
  const pageTitle = computed(() => toValue(title))
  const pageDescription = computed(() => toValue(description))
  const canonical = computed(() => `${siteUrl}${route.fullPath}`)

  const links = computed(() => {
    const alternates = locales.value.map((item) => {
      const code = String(item.code) as LocaleCode
      const path = switchLocalePath(code) ?? route.fullPath
      return { rel: 'alternate' as const, hreflang: code, href: `${siteUrl}${path}` }
    })

    return [
      { rel: 'canonical' as const, href: canonical.value },
      ...alternates,
      { rel: 'alternate' as const, hreflang: 'x-default' as const, href: `${siteUrl}${localePath('/')}` },
      { rel: 'sitemap' as const, href: `${siteUrl}/api/sitemap`, type: 'application/xml' as const }
    ]
  })

  useSeoMeta({
    title: pageTitle,
    description: pageDescription,
    ogTitle: pageTitle,
    ogDescription: pageDescription,
    ogLocale: locale,
    ogImage: `${siteUrl}/images/placeholder-villa.svg`,
    twitterCard: 'summary_large_image'
  })

  useHead({ link: links })
}

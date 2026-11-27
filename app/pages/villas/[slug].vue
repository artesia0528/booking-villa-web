<script setup lang="ts">
import { ChevronRight } from '@lucide/vue'
import type { Quote, VillaDetail } from '#shared/types'
import { usePageSeo } from '~/features/seo/composables/usePageSeo'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const config = useRuntimeConfig()
const slug = computed(() => String(route.params.slug ?? ''))
const quote = shallowRef<Quote | null>(null)
const { data: villa, error, pending } = await useFetch<VillaDetail>(() => `/api/villas/${slug.value}`, {
  query: computed(() => ({ locale: String(locale.value) }))
})
const hero = computed(() => villa.value?.heroImage ?? null)
const siteUrl = String(config.public.siteUrl).replace(/\/$/, ''), pageUrl = computed(() => `${siteUrl}${route.path}`)
const imageUrl = computed(() => {
  const url = hero.value?.url ?? '/images/villas/exterior.svg'
  return url.startsWith('http') ? url : `${siteUrl}${url}`
})
usePageSeo(
  computed(() => `${villa.value?.name ?? t('app.name')} · ${t('seo.villaTitle')}`),
  computed(() => villa.value?.description ?? t('seo.villaDescription')),
  { image: hero.value?.url }
)

useHead({
  script: computed(() => villa.value ? [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'LodgingBusiness',
      '@id': `${pageUrl.value}#lodging`,
      name: villa.value.name,
      description: villa.value.description ?? '',
      url: pageUrl.value,
      image: [imageUrl.value]
    }).replace(/</g, '\\u003c')
  }] : [])
})
const anchors = computed(() => [
  { label: t('hub.galleryTitle'), href: '#gallery' },
  { label: t('hub.aboutTitle'), href: '#details' },
  { label: t('hub.faqTitle'), href: '#faq' },
  { label: t('cta.bookDirect'), href: '#booking' }
])
const facilities = computed(() => [
  { title: t('hub.facility1Title'), body: t('hub.facility1Body') },
  { title: t('hub.facility2Title'), body: t('hub.facility2Body') },
  { title: t('hub.facility3Title'), body: t('hub.facility3Body') }
])
const faqItems = computed(() => [
  { question: t('faq.arrival.question'), answer: t('faq.arrival.answer') },
  { question: t('faq.payment.question'), answer: t('faq.payment.answer') },
  { question: t('faq.cancellation.question'), answer: t('faq.cancellation.answer') }
])
</script>

<template>
  <main class="bg-sand pb-32">
    <AppSection compact>
      <nav class="flex flex-wrap items-center gap-2 text-xs font-semibold text-ink/70" :aria-label="t('hub.breadcrumb')">
        <NuxtLink :to="localePath('/')" class="inline-flex min-h-11 items-center hover:text-clay-dark">{{ t('nav.home') }}</NuxtLink>
        <ChevronRight class="size-3" aria-hidden="true" />
        <NuxtLink :to="localePath('/villas')" class="inline-flex min-h-11 items-center hover:text-clay-dark">{{ t('nav.villas') }}</NuxtLink>
        <ChevronRight class="size-3" aria-hidden="true" />
        <span class="text-ink">{{ villa?.name ?? t('app.name') }}</span>
      </nav>

      <LoadingState v-if="pending" class="mt-8" />
      <ErrorState v-else-if="error" class="mt-8" :description="t('error.generic')" />
      <EmptyState v-else-if="!villa" class="mt-8" :title="t('booking.notFound')" />
      <div v-else class="mt-8 grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
        <ArchImage
          :src="hero?.url ?? '/images/villas/exterior.svg'"
          :alt="hero?.alt ?? t('placeholder.image')"
          :height="1000"
          sizes="100vw lg:40vw"
          priority
        />
        <p v-if="hero?.caption" class="mt-3 text-xs text-ink/70">{{ hero.caption }}</p>
        <div>
          <div class="flex flex-wrap items-center gap-3">
            <h1 class="font-display text-5xl leading-tight text-ink sm:text-6xl">{{ villa.name }}</h1>
            <Badge v-if="villa.isPlaceholder" tone="clay">{{ t('placeholder.label') }}</Badge>
          </div>
          <p class="mt-6 max-w-xl text-base leading-7 text-ink/80">{{ villa.description }}</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <BookingButton to="#booking" />
            <WhatsAppButton :number="villa.whatsappNumber ?? undefined" />
            <a
              v-if="villa.bookingComUrl"
              :href="villa.bookingComUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex min-h-11 items-center text-sm font-semibold text-lagoon underline-offset-4 hover:underline"
            >
              {{ t('cta.viewBookingCom') }}
            </a>
          </div>
          <nav class="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-dune pt-5" :aria-label="t('hub.anchorLabel')">
            <a v-for="item in anchors" :key="item.href" :href="item.href" class="inline-flex min-h-11 items-center text-sm font-semibold text-ink/70 hover:text-clay-dark">
              {{ item.label }}
            </a>
          </nav>
        </div>
      </div>
    </AppSection>

    <template v-if="villa">
      <AppSection id="gallery" tone="dune">
        <SectionHeading :title="t('hub.galleryTitle')" :description="t('hub.galleryIntro')" />
        <VillaGallery class="mt-8" :images="villa.images" />
      </AppSection>

      <AppSection id="details">
        <div class="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 class="font-display text-4xl text-ink">{{ t('hub.aboutTitle') }}</h2>
            <p class="mt-4 text-sm leading-7 text-ink/80">{{ villa.description }}</p>
            <h2 class="mt-10 font-display text-3xl text-ink">{{ t('hub.locationTitle') }}</h2>
            <p class="mt-3 text-sm leading-7 text-ink/75">{{ t('hub.locationIntro') }}</p>
          </div>
          <div>
            <h2 class="font-display text-3xl text-ink">{{ t('hub.facilitiesTitle') }}</h2>
            <ul class="mt-4 divide-y divide-dune border-y border-dune">
              <li v-for="item in facilities" :key="item.title" class="py-5">
                <h3 class="text-sm font-semibold text-ink">{{ item.title }}</h3>
                <p class="mt-1 text-sm leading-6 text-ink/75">{{ item.body }}</p>
              </li>
            </ul>
          </div>
        </div>
      </AppSection>

      <AppSection id="faq" tone="dune" compact>
        <h2 class="font-display text-3xl text-ink">{{ t('hub.faqTitle') }}</h2>
        <FaqList class="mt-6" :items="faqItems" />
      </AppSection>

      <AppSection id="booking">
        <SectionHeading :title="t('hub.bookingTitle')" :description="t('hub.bookingIntro')" />
        <BookingRequestForm class="mt-8" :villa="villa" @quote="quote = $event" />
      </AppSection>
    </template>

    <StickyBookingBar v-if="quote" :price="quote.totalIdr" currency="IDR">
      <BookingButton to="#booking" />
    </StickyBookingBar>
  </main>
</template>

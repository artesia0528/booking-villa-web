<script setup lang="ts">
import type { Quote, VillaDetail, VillaImage } from '#shared/types'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const slug = computed(() => String(route.params.slug ?? ''))
const quote = shallowRef<Quote | null>(null)
const { data: villa, error } = await useFetch<VillaDetail>(() => `/api/villas/${slug.value}`, {
  query: computed(() => ({ locale: String(locale.value) }))
})

usePageSeo(
  computed(() => `${villa.value?.name ?? t('app.name')} · ${t('seo.villaTitle')}`),
  computed(() => villa.value?.description ?? t('seo.villaDescription'))
)

const heroImage = computed<VillaImage | undefined>(() => villa.value?.images.find((item) => item.isHero)
  ?? villa.value?.images[0])

const whatsappUrl = computed(() => {
  const number = villa.value?.whatsappNumber
  if (!number) return ''
  return `https://wa.me/${number.replace(/\D/g, '')}`
})
</script>

<template>
  <main class="bg-sand pb-32">
    <AppSection>
      <NuxtLink :to="localePath('/')" class="text-sm font-semibold text-lagoon hover:underline">
        ← {{ t('nav.home') }}
      </NuxtLink>
      <EmptyState v-if="error" :title="t('empty.default')" :description="t('error.generic')" />
      <div v-else-if="villa" class="mt-8 grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
        <ArchImage
          :src="heroImage?.url ?? '/images/placeholder-villa.svg'"
          :alt="heroImage?.alt ?? t('placeholder.image')"
          :sizes="'(min-width: 1024px) 40vw, 100vw'"
          priority
        />
        <div>
          <div class="flex flex-wrap items-center gap-3">
            <h1 class="font-display text-5xl leading-tight text-ink sm:text-6xl">
              {{ villa.name }}
            </h1>
            <Badge v-if="villa.isPlaceholder" tone="clay">{{ t('placeholder.label') }}</Badge>
          </div>
          <p class="mt-6 max-w-xl text-base leading-7 text-ink/80">
            {{ villa.description }}
          </p>
          <div class="mt-8 flex flex-wrap gap-3">
            <BookingButton to="#booking" />
            <a
              v-if="whatsappUrl"
              :href="whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex min-h-11 items-center justify-center rounded-md border border-lagoon px-5 text-sm font-semibold text-lagoon transition-colors hover:bg-lagoon hover:text-sand"
            >
              {{ t('cta.askWhatsApp') }}
            </a>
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
        </div>
      </div>
    </AppSection>

    <AppSection id="booking" tone="dune">
      <BookingRequestForm v-if="villa" :villa="villa" @quote="quote = $event" />
    </AppSection>

    <StickyBookingBar v-if="quote" :price="quote.totalIdr" currency="IDR">
      <BookingButton to="#booking" />
    </StickyBookingBar>
  </main>
</template>

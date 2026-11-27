<script setup lang="ts">
import { usePageSeo } from '~/features/seo'

definePageMeta({ layout: 'minimal' })

const { t } = useI18n()
usePageSeo(
  computed(() => `${t('booking.checkout.title')} · ${t('app.name')}`),
  computed(() => t('booking.checkout.intro')),
  { noindex: true }
)
</script>

<template>
  <div class="mx-auto w-full max-w-2xl px-4 py-16 sm:px-6 lg:py-24">
    <p class="text-xs font-semibold uppercase tracking-[0.14em] text-lagoon">{{ t('booking.checkout.title') }}</p>
    <h1 class="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">{{ t('booking.checkout.title') }}</h1>
    <p class="mt-4 text-base leading-7 text-ink/80">{{ t('booking.checkout.intro') }}</p>
    <p class="mt-8 border-l-2 border-clay pl-4 text-sm leading-7 text-ink/75">{{ t('booking.checkout.placeholder') }}</p>
  </div>
</template>

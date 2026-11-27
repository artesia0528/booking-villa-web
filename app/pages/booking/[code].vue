<script setup lang="ts">
import { usePageSeo } from '~/features/seo'

definePageMeta({ layout: 'minimal' })

const { t } = useI18n()
const route = useRoute()
const code = computed(() => String(route.params.code ?? ''))

usePageSeo(
  computed(() => `${t('booking.status.title')} · ${t('app.name')}`),
  computed(() => t('booking.status.intro')),
  { noindex: true }
)
</script>

<template>
  <div class="mx-auto w-full max-w-2xl px-4 py-16 sm:px-6 lg:py-24">
    <p class="text-xs font-semibold uppercase tracking-[0.14em] text-lagoon">{{ t('booking.status.title') }}</p>
    <h1 class="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">{{ t('booking.status.title') }}</h1>
    <p class="mt-4 text-base leading-7 text-ink/80">{{ t('booking.status.intro') }}</p>
    <p v-if="code" class="mt-6 text-sm text-ink/70">{{ t('booking.reference') }}: <span class="font-semibold text-ink">{{ code }}</span></p>
    <p class="mt-8 border-l-2 border-clay pl-4 text-sm leading-7 text-ink/75">{{ t('booking.status.placeholder') }}</p>
  </div>
</template>

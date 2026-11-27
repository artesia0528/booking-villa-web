<script setup lang="ts">
import type { ContentPage, VillaSummary } from '#shared/types'
import { usePageSeo } from '~/features/seo/composables/usePageSeo'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const { data: villas, error, pending } = await useFetch<VillaSummary[]>('/api/villas', {
  query: computed(() => ({ locale: String(locale.value) }))
})
const { data: content } = await useFetch<ContentPage>('/api/content/pages/villas', {
  query: computed(() => ({ locale: String(locale.value) }))
})

usePageSeo(
  computed(() => content.value?.seoTitle ?? t('seo.villasTitle')),
  computed(() => content.value?.seoDescription ?? t('seo.villasDescription')),
  { image: computed(() => content.value?.ogImageUrl) }
)
</script>

<template>
  <main class="bg-sand pb-20">
    <AppSection compact>
      <SectionHeading
        :eyebrow="t('villas.eyebrow')"
        :title="t('villas.title')"
        :description="t('villas.intro')"
      />
    </AppSection>

    <AppSection tone="dune">
      <div class="mt-1">
        <ErrorState v-if="error" :description="t('error.generic')" />
        <LoadingState v-else-if="pending" />
        <EmptyState v-else-if="!villas?.length" :title="t('empty.default')" />
        <div v-else class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <VillaCard v-for="villa in villas" :key="villa.id" :villa="villa" />
        </div>
      </div>
    </AppSection>

    <AppSection compact>
      <div class="flex flex-wrap items-end justify-between gap-6">
        <p class="max-w-xl text-sm leading-6 text-ink/75">{{ t('villas.closing') }}</p>
        <div class="flex flex-wrap gap-3">
          <BookingButton :to="localePath('/')" :label="t('cta.backHome')" variant="secondary" />
          <WhatsAppButton compact />
        </div>
      </div>
    </AppSection>
  </main>
</template>

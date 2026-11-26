<script setup lang="ts">
import type { VillaSummary } from '#shared/types'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const { data: villas, error } = await useFetch<VillaSummary[]>('/api/villas', {
  query: computed(() => ({ locale: String(locale.value) }))
})

usePageSeo(
  computed(() => t('seo.homeTitle')),
  computed(() => t('seo.homeDescription'))
)
</script>

<template>
  <main class="bg-sand pb-20">
    <AppSection>
      <div class="grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
        <div>
          <p class="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-lagoon">
            {{ t('home.eyebrow') }}
          </p>
          <h1 class="font-display text-5xl leading-[1.05] text-ink sm:text-6xl">
            {{ t('home.title') }}
          </h1>
          <p class="mt-6 max-w-xl text-base leading-7 text-ink/80">
            {{ t('home.intro') }}
          </p>
          <p class="mt-3 max-w-xl text-sm leading-6 text-ink/70">
            {{ t('home.placeholderIntro') }}
          </p>
          <div class="mt-8 flex flex-wrap gap-3">
            <BookingButton :to="`#villas`" />
            <Button variant="secondary">{{ t('cta.askWhatsApp') }}</Button>
          </div>
        </div>
        <ArchImage
          src="/images/placeholder-villa.svg"
          :alt="t('home.heroAlt')"
          :sizes="'(min-width: 1024px) 45vw, 100vw'"
          priority
        />
      </div>
    </AppSection>

    <AppSection id="villas" tone="dune">
      <div class="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading :title="t('home.villasTitle')" :description="t('home.villasIntro')" />
        <LanguageSwitcher />
      </div>
      <p v-if="error" role="alert" class="mt-8 text-sm text-clay-dark">
        {{ t('error.generic') }}
      </p>
      <div v-else class="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card v-for="villa in villas ?? []" :key="villa.id" class="overflow-hidden">
          <ArchImage
            src="/images/placeholder-villa.svg"
            :alt="t('placeholder.image')"
            :height="700"
            :sizes="'(min-width: 1024px) 30vw, 100vw'"
          />
          <div class="space-y-4 p-6">
            <div class="flex flex-wrap items-center gap-2">
              <h3 class="font-display text-3xl text-ink">{{ villa.name }}</h3>
              <Badge v-if="villa.isPlaceholder" tone="clay">{{ t('placeholder.label') }}</Badge>
            </div>
            <p class="text-sm leading-6 text-ink/80">{{ villa.description }}</p>
            <BookingButton
              :to="localePath(`/villas/${villa.slug}`)"
              :label="t('cta.viewVilla')"
              variant="secondary"
            />
          </div>
        </Card>
      </div>
    </AppSection>
  </main>
</template>

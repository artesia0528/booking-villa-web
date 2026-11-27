<script setup lang="ts">
import type { ContentPage, VillaSummary } from '#shared/types'
import { usePageSeo } from '~/features/seo/composables/usePageSeo'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const { data: villas, error, pending } = await useFetch<VillaSummary[]>('/api/villas', {
  query: computed(() => ({ locale: String(locale.value) }))
})
const { data: content } = await useFetch<ContentPage>('/api/content/pages/home', {
  query: computed(() => ({ locale: String(locale.value) }))
})

usePageSeo(
  computed(() => content.value?.seoTitle ?? t('seo.homeTitle')),
  computed(() => content.value?.seoDescription ?? t('seo.homeDescription')),
  { image: computed(() => content.value?.ogImageUrl) }
)

const steps = computed(() => [
  { title: t('home.step1Title'), description: t('home.step1Description') },
  { title: t('home.step2Title'), description: t('home.step2Description') },
  { title: t('home.step3Title'), description: t('home.step3Description') }
])
const faqItems = computed(() => [
  { question: t('faq.arrival.question'), answer: t('faq.arrival.answer') },
  { question: t('faq.payment.question'), answer: t('faq.payment.answer') }
])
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
          <p class="mt-6 max-w-xl text-base leading-7 text-ink/80">{{ t('home.intro') }}</p>
          <p class="mt-3 max-w-xl text-sm leading-6 text-ink/70">{{ t('home.previewNote') }}</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <BookingButton :to="localePath('/villas')" />
            <WhatsAppButton compact />
          </div>
        </div>
        <ArchImage
          src="/images/placeholder-villa.svg"
          :alt="t('home.heroAlt')"
          :height="900"
          :sizes="'(min-width: 1024px) 45vw, 100vw'"
          priority
        />
      </div>
    </AppSection>

    <AppSection id="villas" tone="dune">
      <div class="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading :title="t('home.villasTitle')" :description="t('home.villasIntro')" />
        <NuxtLink :to="localePath('/villas')" class="flex min-h-11 items-center text-sm font-semibold text-lagoon hover:underline">
          {{ t('home.viewAllVillas') }}
        </NuxtLink>
      </div>
      <div class="mt-8">
        <ErrorState v-if="error" :description="t('error.generic')" />
        <LoadingState v-else-if="pending" />
        <EmptyState v-else-if="!villas?.length" :title="t('empty.default')" />
        <div v-else class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <VillaCard v-for="villa in villas" :key="villa.id" :villa="villa" />
        </div>
      </div>
    </AppSection>

    <AppSection>
      <div class="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <SectionHeading
          :eyebrow="t('home.directEyebrow')"
          :title="t('home.directTitle')"
          :description="t('home.directIntro')"
        />
        <ol class="divide-y divide-dune border-y border-dune">
          <li v-for="(step, index) in steps" :key="step.title" class="grid gap-2 py-5 sm:grid-cols-[3rem_1fr]">
            <span class="font-display text-2xl text-clay-dark">{{ String(index + 1).padStart(2, '0') }}</span>
            <div>
              <h3 class="text-sm font-semibold text-ink">{{ step.title }}</h3>
              <p class="mt-1 text-sm leading-6 text-ink/75">{{ step.description }}</p>
            </div>
          </li>
        </ol>
      </div>
    </AppSection>

    <AppSection tone="dune" compact>
      <div class="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 class="font-display text-4xl text-ink">{{ t('home.closingTitle') }}</h2>
          <p class="mt-3 max-w-xl text-sm leading-6 text-ink/75">{{ t('home.closingIntro') }}</p>
        </div>
        <div class="flex flex-wrap gap-3">
          <BookingButton :to="localePath('/villas')" />
          <WhatsAppButton />
        </div>
      </div>
    </AppSection>

    <AppSection compact>
      <div class="max-w-2xl">
        <h2 class="font-display text-3xl text-ink">{{ t('home.faqTitle') }}</h2>
        <FaqList class="mt-6" :items="faqItems" />
      </div>
    </AppSection>
  </main>
</template>

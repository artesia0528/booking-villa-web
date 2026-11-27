<script setup lang="ts">
import type { ContentPage, GalleryItem, VillaSummary } from "#shared/types";
import { usePageSeo } from "~/features/seo/composables/usePageSeo";

const { t, locale } = useI18n();
const localePath = useLocalePath();
const {
  data: villas,
  error,
  pending,
  refresh: refreshVillas,
} = await useFetch<VillaSummary[]>("/api/villas", {
  query: computed(() => ({ locale: String(locale.value) })),
});
const { data: gallery } = await useFetch<GalleryItem[]>("/api/gallery", {
  query: computed(() => ({ locale: String(locale.value) })),
});
const { data: content } = await useFetch<ContentPage>(
  "/api/content/pages/home",
  {
    query: computed(() => ({ locale: String(locale.value) })),
  },
);

const leadVilla = computed(
  () =>
    villas.value?.find((villa) => villa.heroImage) ?? villas.value?.[0] ?? null,
);
const heroImage = computed(
  () =>
    content.value?.heroImageUrl ??
    leadVilla.value?.heroImage?.url ??
    "/images/villas/exterior.svg",
);
const heroAlt = computed(() =>
  content.value?.heroImageUrl
    ? ""
    : (leadVilla.value?.heroImage?.alt ?? t("home.heroAlt")),
);

usePageSeo(
  computed(() => content.value?.seoTitle ?? t("seo.homeTitle")),
  computed(() => content.value?.seoDescription ?? t("seo.homeDescription")),
  { image: computed(() => content.value?.ogImageUrl) },
);

const steps = computed(() => [
  { title: t("home.step1Title"), description: t("home.step1Description") },
  { title: t("home.step2Title"), description: t("home.step2Description") },
  { title: t("home.step3Title"), description: t("home.step3Description") },
]);
const faqItems = computed(() => [
  { question: t("faq.arrival.question"), answer: t("faq.arrival.answer") },
  { question: t("faq.payment.question"), answer: t("faq.payment.answer") },
  {
    question: t("faq.cancellation.question"),
    answer: t("faq.cancellation.answer"),
  },
]);
</script>

<template>
  <main class="bg-sand pb-20">
    <AppSection>
      <div
        class="grid gap-8 lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:gap-16"
      >
        <ArchImage
          :src="heroImage"
          :alt="heroAlt"
          :height="900"
          sizes="100vw lg:58vw"
          class="h-96 sm:h-128 lg:h-168"
          priority
        />
        <div class="max-w-xl py-2 lg:py-8">
          <p
            class="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-lagoon"
          >
            {{ t("home.eyebrow") }}
          </p>
          <h1
            class="font-display text-5xl leading-[1.02] text-ink sm:text-6xl lg:text-7xl"
          >
            {{ t("home.title") }}
          </h1>
          <p class="mt-6 max-w-xl text-base leading-7 text-ink/80">
            {{ t("home.intro") }}
          </p>
          <p
            class="mt-5 max-w-xl border-l-2 border-clay pl-4 text-sm leading-6 text-ink/70"
          >
            {{ t("home.previewNote") }}
          </p>
          <div class="mt-8 flex flex-wrap gap-3">
            <BookingButton :to="localePath('/villas')" />
            <WhatsAppButton compact />
          </div>
        </div>
      </div>
    </AppSection>

    <AppSection id="villas" tone="dune">
      <div class="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          :title="t('home.villasTitle')"
          :description="t('home.villasIntro')"
        />
        <NuxtLink
          :to="localePath('/villas')"
          class="flex min-h-11 items-center text-sm font-semibold text-lagoon hover:underline"
        >
          {{ t("home.viewAllVillas") }}
        </NuxtLink>
      </div>
      <div class="mt-8">
        <ErrorState v-if="error" :description="t('error.generic')">
          <template #action>
            <Button variant="secondary" @click="refreshVillas()">
              {{ t("error.retry") }}
            </Button>
          </template>
        </ErrorState>
        <LoadingState v-else-if="pending" />
        <EmptyState v-else-if="!villas?.length" :title="t('empty.default')" />
        <div v-else class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <VillaCard v-for="villa in villas" :key="villa.id" :villa="villa" />
        </div>
      </div>
    </AppSection>

    <AppSection v-if="gallery?.length" class="overflow-hidden">
      <div
        class="grid gap-8 lg:grid-cols-[.72fr_1.28fr] lg:items-end lg:gap-16"
      >
        <SectionHeading
          :title="t('home.galleryTitle')"
          :description="t('home.galleryIntro')"
        />
        <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
          <NuxtLink
            v-for="(item, index) in gallery.slice(0, 4)"
            :key="item.id"
            :to="localePath(`/villas/${item.villaSlug}`)"
            class="group relative block min-h-40 overflow-hidden bg-dune focus-visible:outline-lagoon"
            :class="index === 0 ? 'col-span-2 row-span-2 min-h-80' : 'min-h-40'"
            :aria-label="`${item.villaName}: ${item.caption ?? item.alt ?? t('cta.viewVilla')}`"
          >
            <NuxtImg
              :src="item.url"
              :alt="item.alt ?? ''"
              :width="index === 0 ? 1200 : 600"
              :height="index === 0 ? 900 : 600"
              :sizes="
                index === 0
                  ? '(min-width: 1024px) 40vw, 100vw'
                  : '(min-width: 768px) 20vw, 50vw'
              "
              class="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
            <span
              class="absolute inset-x-0 bottom-0 bg-ink/70 px-4 py-3 text-sm text-sand"
            >
              {{ item.caption ?? item.villaName }}
            </span>
          </NuxtLink>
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
        <ol class="space-y-3">
          <li
            v-for="(step, index) in steps"
            :key="step.title"
            class="grid gap-4 border border-dune bg-dune/30 p-5 sm:grid-cols-[3rem_1fr] sm:gap-6 sm:p-6"
          >
            <span
              class="flex h-11 w-11 items-center justify-center rounded-full bg-lagoon text-sm font-semibold text-sand"
            >
              {{ index + 1 }}
            </span>
            <div>
              <h3 class="font-display text-2xl leading-tight text-ink">
                {{ step.title }}
              </h3>
              <p class="mt-2 max-w-xl text-sm leading-6 text-ink/75">
                {{ step.description }}
              </p>
            </div>
          </li>
        </ol>
      </div>
    </AppSection>

    <AppSection tone="dune">
      <div class="grid gap-10 lg:grid-cols-[1fr_.85fr] lg:gap-16">
        <div>
          <h2 class="font-display text-4xl leading-tight text-ink sm:text-5xl">
            {{ t("home.faqTitle") }}
          </h2>
          <p class="mt-4 max-w-xl text-base leading-7 text-ink/75">
            {{ t("home.faqIntro") }}
          </p>
          <FaqList class="mt-8" :items="faqItems" />
        </div>
        <aside
          class="flex flex-col items-start justify-center border-l-2 border-clay pl-6 lg:pl-10"
        >
          <h3 class="font-display text-3xl leading-tight text-ink">
            {{ t("home.faqHelpTitle") }}
          </h3>
          <p class="mt-3 max-w-md text-sm leading-6 text-ink/75">
            {{ t("home.faqHelpIntro") }}
          </p>
          <div class="mt-6 flex flex-wrap gap-3">
            <WhatsAppButton />
            <BookingButton :to="localePath('/villas')" />
          </div>
        </aside>
      </div>
    </AppSection>

    <AppSection compact>
      <div class="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 class="font-display text-4xl text-ink">
            {{ t("home.closingTitle") }}
          </h2>
          <p class="mt-3 max-w-xl text-sm leading-6 text-ink/75">
            {{ t("home.closingIntro") }}
          </p>
        </div>
        <div class="flex flex-wrap gap-3">
          <BookingButton :to="localePath('/villas')" />
          <WhatsAppButton />
        </div>
      </div>
    </AppSection>
  </main>
</template>

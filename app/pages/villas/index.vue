<script setup lang="ts">
import type { ContentPage, VillaSummary } from "#shared/types";
import { usePageSeo } from "~/features/seo/composables/usePageSeo";

const { t, locale } = useI18n();
const {
  data: villas,
  error,
  pending,
} = await useFetch<VillaSummary[]>("/api/villas", {
  query: computed(() => ({ locale: String(locale.value) })),
});
const { data: content } = await useFetch<ContentPage>(
  "/api/content/pages/villas",
  {
    query: computed(() => ({ locale: String(locale.value) })),
  },
);
const featuredVilla = computed(
  () =>
    villas.value?.find((villa) => villa.heroImage) ?? villas.value?.[0] ?? null,
);
const introImage = computed(
  () =>
    content.value?.heroImageUrl ??
    featuredVilla.value?.heroImage?.url ??
    "/images/villas/exterior.svg",
);
const introImageAlt = computed(() =>
  introImage.value === featuredVilla.value?.heroImage?.url
    ? (featuredVilla.value?.heroImage?.alt ?? "")
    : "",
);

usePageSeo(
  computed(() => content.value?.seoTitle ?? t("seo.villasTitle")),
  computed(() => content.value?.seoDescription ?? t("seo.villasDescription")),
  { image: computed(() => content.value?.ogImageUrl) },
);
</script>

<template>
  <main class="bg-sand pb-20">
    <AppSection>
      <div
        class="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:gap-16"
      >
        <div class="max-w-xl py-2 lg:py-8">
          <p
            class="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-lagoon"
          >
            {{ t("villas.eyebrow") }}
          </p>
          <h1
            class="font-display text-5xl leading-[1.02] text-ink sm:text-6xl lg:text-7xl"
          >
            {{ t("villas.title") }}
          </h1>
          <p class="mt-5 max-w-lg text-base leading-7 text-ink/75">
            {{ t("villas.intro") }}
          </p>
          <a
            href="#collection"
            class="mt-7 inline-flex min-h-11 items-center border-b border-lagoon text-sm font-semibold text-lagoon transition-colors hover:border-clay-dark hover:text-clay-dark"
          >
            {{ t("villas.browseCollection") }}
          </a>
        </div>
        <ArchImage
          :src="introImage"
          :alt="introImageAlt"
          :height="800"
          sizes="100vw lg:58vw"
          class="aspect-[1.15] min-h-72 sm:min-h-96 lg:min-h-[34rem]"
          priority
        />
      </div>
    </AppSection>

    <AppSection id="collection" tone="dune">
      <div class="flex flex-wrap items-end justify-between gap-5">
        <SectionHeading
          :title="t('villas.collectionTitle')"
          :description="t('villas.collectionIntro')"
        />
        <p v-if="villas && !error" class="pb-1 text-sm text-ink/70">
          {{ t("villas.collectionCount", { count: villas.length }) }}
        </p>
      </div>
      <div class="mt-10">
        <ErrorState v-if="error" :description="t('error.generic')" />
        <LoadingState v-else-if="pending" />
        <EmptyState
          v-else-if="!villas?.length"
          :title="t('villas.emptyTitle')"
          :description="t('villas.emptyIntro')"
        >
          <WhatsAppButton />
        </EmptyState>
        <div
          v-else
          class="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-12"
        >
          <VillaCard v-for="villa in villas" :key="villa.id" :villa="villa" />
        </div>
      </div>
    </AppSection>

    <AppSection tone="sand">
      <div class="grid gap-7 md:grid-cols-[1fr_auto] md:items-center md:gap-12">
        <div>
          <h2 class="font-display text-3xl leading-tight text-ink sm:text-4xl">
            {{ t("villas.closingTitle") }}
          </h2>
          <p class="mt-3 max-w-2xl text-sm leading-6 text-ink/75">
            {{ t("villas.closing") }}
          </p>
        </div>
        <div class="flex flex-wrap gap-3 md:justify-end">
          <WhatsAppButton compact />
        </div>
      </div>
    </AppSection>
  </main>
</template>

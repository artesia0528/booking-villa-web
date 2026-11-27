<script setup lang="ts">
import type { VillaSummary } from "#shared/types";

const props = defineProps<{ villa: VillaSummary }>();
const localePath = useLocalePath();
const to = computed(() => localePath(`/villas/${props.villa.slug}`));
</script>

<template>
  <Card
    class="group h-full overflow-hidden transition-colors hover:border-lagoon/50"
  >
    <NuxtLink
      :to="to"
      class="flex h-full flex-col focus-visible:-outline-offset-2"
      :aria-label="`${villa.name} — ${$t('cta.viewVilla')}`"
    >
      <div class="relative">
        <ArchImage
          :src="villa.heroImage?.url ?? '/images/villas/exterior.svg'"
          :alt="villa.heroImage?.alt ?? $t('placeholder.image')"
          :height="750"
          sizes="100vw sm:50vw lg:33vw"
          class="aspect-4/3"
        />
        <Badge
          v-if="villa.isPlaceholder"
          tone="clay"
          class="absolute left-4 top-4"
        >
          {{ $t("placeholder.label") }}
        </Badge>
      </div>
      <div class="flex flex-1 flex-col p-5 sm:p-6">
        <div class="flex flex-wrap items-center gap-2">
          <h3 class="font-display text-2xl leading-tight text-ink">
            {{ villa.name }}
          </h3>
        </div>
        <p
          v-if="villa.description"
          class="mt-3 line-clamp-2 text-sm leading-6 text-ink/75"
        >
          {{ villa.description }}
        </p>
        <p v-if="villa.heroImage?.caption" class="mt-2 text-xs text-ink/70">
          {{ villa.heroImage.caption }}
        </p>
        <span
          class="mt-auto inline-flex min-h-11 items-end pt-4 text-sm font-semibold text-lagoon group-hover:underline"
        >
          {{ $t("cta.viewVilla") }}
        </span>
      </div>
    </NuxtLink>
  </Card>
</template>

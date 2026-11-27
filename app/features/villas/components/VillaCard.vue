<script setup lang="ts">
import type { VillaSummary } from '#shared/types'

const props = defineProps<{ villa: VillaSummary }>()
const localePath = useLocalePath()
const to = computed(() => localePath(`/villas/${props.villa.slug}`))
</script>

<template>
  <Card class="group overflow-hidden">
    <NuxtLink :to="to" class="block" :aria-label="`${villa.name} — ${$t('cta.viewVilla')}`">
      <ArchImage
        :src="villa.heroImage?.url ?? '/images/placeholder-villa.svg'"
        :alt="villa.heroImage?.alt ?? $t('placeholder.image')"
        :height="900"
        :sizes="'(min-width: 1024px) 30vw, 100vw'"
      />
      <div class="p-5">
        <div class="flex flex-wrap items-center gap-2">
          <h3 class="font-display text-2xl leading-tight text-ink">{{ villa.name }}</h3>
          <Badge v-if="villa.isPlaceholder" tone="clay">{{ $t('placeholder.label') }}</Badge>
        </div>
        <p v-if="villa.description" class="mt-2 line-clamp-2 text-sm leading-6 text-ink/75">
          {{ villa.description }}
        </p>
        <span class="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-lagoon group-hover:underline">
          {{ $t('cta.viewVilla') }}
        </span>
      </div>
    </NuxtLink>
  </Card>
</template>

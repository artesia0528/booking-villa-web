<script setup lang="ts">
import type { CurrencyCode, PriceLine } from '#shared/types'
import { formatMoney } from '#shared/utils/format'

const props = withDefaults(defineProps<{
  lines: PriceLine[]
  total: number
  currency?: CurrencyCode
  locale?: string
  estimate?: string
}>(), {
  currency: 'IDR',
  locale: 'en',
  estimate: undefined
})

const hasPlaceholder = computed(() => props.lines.some((line) => line.isPlaceholder))

function rate(rateBps?: number) {
  return rateBps ? `${Number((rateBps / 100).toFixed(2))}%` : null
}
</script>

<template>
  <dl class="space-y-3 text-sm">
    <div v-for="(line, index) in props.lines" :key="`${line.labelKey}-${index}`" class="flex items-baseline justify-between gap-4">
      <dt class="text-ink/80">
        {{ $t(line.labelKey) }}
        <span v-if="rate(line.rateBps)" class="ml-1 text-xs text-ink/70">({{ rate(line.rateBps) }})</span>
      </dt>
      <dd class="tabular-nums text-ink">{{ formatMoney(line.amount, props.currency, props.locale) }}</dd>
    </div>
    <div class="flex items-baseline justify-between gap-4 border-t border-dune pt-3">
      <dt class="font-semibold text-ink">{{ $t('form.total') }}</dt>
      <dd class="text-right">
        <span class="block font-display text-2xl tabular-nums text-lagoon">{{ formatMoney(props.total, props.currency, props.locale) }}</span>
        <span v-if="props.estimate" class="mt-1 block text-xs text-ink/70">{{ props.estimate }}</span>
        <span v-else class="mt-1 block text-xs text-ink/70">{{ $t('currency.chargedNote') }}</span>
      </dd>
    </div>
  </dl>
  <PlaceholderNote v-if="hasPlaceholder" class="mt-4" :label="$t('placeholder.pricing')" />
</template>

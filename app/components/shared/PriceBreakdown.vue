<script setup lang="ts">
import { formatMoney } from '~/utils/format'
import type { CurrencyCode, PriceLine } from '#shared/types'

const props = withDefaults(defineProps<{
  lines: PriceLine[]
  total: number
  currency?: CurrencyCode
  locale?: string
}>(), {
  currency: 'IDR',
  locale: 'id-ID'
})
</script>

<template>
  <dl class="space-y-3 text-sm">
    <div v-for="line in props.lines" :key="line.labelKey" class="flex items-baseline justify-between gap-4">
      <dt class="text-ink/80">{{ $t(line.labelKey) }}</dt>
      <dd class="tabular-nums text-ink">{{ formatMoney(line.amount, props.currency, props.locale) }}</dd>
    </div>
    <div class="flex items-baseline justify-between gap-4 border-t border-dune pt-3">
      <dt class="font-semibold text-ink">{{ $t('form.total') }}</dt>
      <dd class="font-display text-2xl tabular-nums text-lagoon">
        {{ formatMoney(props.total, props.currency, props.locale) }}
      </dd>
    </div>
  </dl>
</template>

<script setup lang="ts">
import { formatMoney } from '~/utils/format'
import type { CurrencyCode } from '#shared/types'

const props = withDefaults(defineProps<{
  price: number
  currency?: CurrencyCode
}>(), {
  currency: 'IDR'
})
</script>

<template>
  <div class="fixed inset-x-0 bottom-0 z-40 border-t border-dune bg-sand/95 px-4 py-3 backdrop-blur md:hidden">
    <div class="mx-auto flex max-w-[1200px] items-center justify-between gap-4">
      <div>
        <p class="text-xs uppercase tracking-[0.14em] text-ink/70">{{ $t('app.tagline') }}</p>
        <p class="font-display text-xl text-ink">{{ formatMoney(props.price, props.currency) }}</p>
      </div>
      <slot>
        <BookingButton to="#booking" />
      </slot>
    </div>
  </div>
</template>

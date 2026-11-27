<script setup lang="ts">
import { Minus, Plus } from '@lucide/vue'

const props = withDefaults(defineProps<{
  adults: number
  children: number
  maxAdults?: number
  maxChildren?: number
}>(), {
  maxAdults: 10,
  maxChildren: 10
})

const emit = defineEmits<{
  'update:adults': [value: number]
  'update:children': [value: number]
}>()

function step(value: number, delta: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value + delta))
}
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-2">
    <fieldset class="rounded-xl border border-dune p-3">
      <legend class="px-1 text-xs font-semibold uppercase tracking-[0.14em] text-ink/70">{{ $t('form.adults') }}</legend>
      <div class="flex items-center justify-between gap-3">
        <button type="button" class="inline-flex size-11 items-center justify-center rounded-full border border-dune text-ink disabled:opacity-40" :disabled="adults <= 1" :aria-label="$t('form.adults')" @click="emit('update:adults', step(props.adults, -1, 1, props.maxAdults))"><Minus :size="16" aria-hidden="true" /></button>
        <output class="text-base font-semibold tabular-nums text-ink">{{ adults }}</output>
        <button type="button" class="inline-flex size-11 items-center justify-center rounded-full border border-dune text-ink disabled:opacity-40" :disabled="adults >= maxAdults" :aria-label="$t('form.adults')" @click="emit('update:adults', step(props.adults, 1, 1, props.maxAdults))"><Plus :size="16" aria-hidden="true" /></button>
      </div>
    </fieldset>
    <fieldset class="rounded-xl border border-dune p-3">
      <legend class="px-1 text-xs font-semibold uppercase tracking-[0.14em] text-ink/70">{{ $t('form.children') }}</legend>
      <div class="flex items-center justify-between gap-3">
        <button type="button" class="inline-flex size-11 items-center justify-center rounded-full border border-dune text-ink disabled:opacity-40" :disabled="children <= 0" :aria-label="$t('form.children')" @click="emit('update:children', step(props.children, -1, 0, props.maxChildren))"><Minus :size="16" aria-hidden="true" /></button>
        <output class="text-base font-semibold tabular-nums text-ink">{{ children }}</output>
        <button type="button" class="inline-flex size-11 items-center justify-center rounded-full border border-dune text-ink disabled:opacity-40" :disabled="children >= maxChildren" :aria-label="$t('form.children')" @click="emit('update:children', step(props.children, 1, 0, props.maxChildren))"><Plus :size="16" aria-hidden="true" /></button>
      </div>
    </fieldset>
  </div>
</template>

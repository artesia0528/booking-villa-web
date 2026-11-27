<script setup lang="ts">
import { DISPLAY_CURRENCIES } from '#shared/constants'
import type { CurrencyCode } from '#shared/types'

const props = withDefaults(defineProps<{
  modelValue: CurrencyCode
  compact?: boolean
}>(), {
  compact: false
})

const emit = defineEmits<{
  'update:modelValue': [value: CurrencyCode]
}>()

const { t } = useI18n()

const options = computed(() => DISPLAY_CURRENCIES.map((code) => ({
  value: code,
  label: `${code} · ${t(`currency.${code}`)}`
})))
</script>

<template>
  <Select
    v-if="!props.compact"
    :label="$t('form.currency')"
    :model-value="modelValue"
    :options="options"
    @update:model-value="emit('update:modelValue', $event as CurrencyCode)"
  />
  <select
    v-else
    :value="modelValue"
    :aria-label="t('form.currency')"
    class="h-11 rounded-sm border border-dune bg-sand px-2 text-xs font-semibold text-ink"
    @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value as CurrencyCode)"
  >
    <option v-for="option in options" :key="option.value" :value="option.value">
      {{ option.value }}
    </option>
  </select>
</template>

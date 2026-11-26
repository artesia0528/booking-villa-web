<script setup lang="ts">
import { DISPLAY_CURRENCIES } from '#shared/constants'
import type { CurrencyCode } from '#shared/types'

defineProps<{
  modelValue: CurrencyCode
}>()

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
    :label="$t('form.currency')"
    :model-value="modelValue"
    :options="options"
    @update:model-value="emit('update:modelValue', $event as CurrencyCode)"
  />
</template>

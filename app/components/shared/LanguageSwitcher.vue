<script setup lang="ts">
import type { LocaleCode } from '#shared/types'

const props = withDefaults(defineProps<{
  compact?: boolean
}>(), {
  compact: false
})

const { t, locale, locales } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const options = computed(() => locales.value.map((item) => ({
  value: item.code as LocaleCode,
  label: String(item.name ?? item.code),
  short: String(item.code).toUpperCase()
})))

function onUpdate(value: LocaleCode) {
  const path = switchLocalePath(value)
  if (path) {
    void navigateTo(path)
  }
}
</script>

<template>
  <Select
    v-if="!props.compact"
    :label="$t('form.language')"
    :model-value="String(locale)"
    :options="options"
    @update:model-value="onUpdate($event as LocaleCode)"
  />
  <select
    v-else
    :value="String(locale)"
    :aria-label="t('form.language')"
    class="h-11 w-16 rounded-md border border-dune bg-sand px-2 text-xs font-semibold uppercase tracking-[0.08em] text-ink"
    @change="onUpdate(($event.target as HTMLSelectElement).value as LocaleCode)"
  >
    <option v-for="option in options" :key="option.value" :value="option.value">
      {{ option.short }}
    </option>
  </select>
</template>

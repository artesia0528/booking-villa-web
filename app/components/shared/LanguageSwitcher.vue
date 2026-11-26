<script setup lang="ts">
import type { LocaleCode } from '#shared/types'

const { locale, locales } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const options = computed(() => locales.value.map((item) => ({
  value: item.code as LocaleCode,
  label: String(item.name ?? item.code)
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
    :label="$t('form.language')"
    :model-value="String(locale)"
    :options="options"
    @update:model-value="onUpdate($event as LocaleCode)"
  />
</template>

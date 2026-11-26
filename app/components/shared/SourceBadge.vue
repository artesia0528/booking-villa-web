<script setup lang="ts">
import type { BookingSource } from '#shared/types'

const props = defineProps<{
  source: BookingSource
}>()

const { t } = useI18n()
</script>

<template>
  <Badge tone="lagoon">{{ t(`source.${props.source}`) }}</Badge>
</template>

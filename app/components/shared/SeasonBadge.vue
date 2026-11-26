<script setup lang="ts">
import type { SeasonKind } from '#shared/types'

const props = defineProps<{
  kind: SeasonKind
}>()

const { t } = useI18n()

const tones: Record<SeasonKind, 'clay' | 'lagoon' | 'palm' | 'dune'> = {
  dry: 'clay',
  rainy: 'lagoon',
  high: 'palm',
  peak: 'clay',
  special: 'dune'
}
</script>

<template>
  <Badge :tone="tones[props.kind]">{{ t(`season.${props.kind}`) }}</Badge>
</template>

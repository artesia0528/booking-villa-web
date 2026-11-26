<script setup lang="ts">
import { cn } from '~/utils/cn'

const props = withDefaults(defineProps<{
  tone?: 'clay' | 'lagoon' | 'palm' | 'dune'
}>(), {
  tone: 'dune'
})

const toneClasses = {
  clay: 'bg-clay/15 text-clay-dark',
  lagoon: 'bg-lagoon/15 text-lagoon',
  palm: 'bg-palm/15 text-palm',
  dune: 'bg-dune text-ink'
}
</script>

<template>
  <span :class="cn('inline-flex min-h-7 items-center rounded-full px-3 text-xs font-semibold', toneClasses[props.tone])">
    <slot />
  </span>
</template>

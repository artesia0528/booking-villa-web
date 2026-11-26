<script setup lang="ts">
import { cn } from '~/utils/cn'

const props = withDefaults(defineProps<{
  as?: string
  tone?: 'sand' | 'dune'
  compact?: boolean
}>(), {
  as: 'section',
  tone: 'sand'
})
</script>

<template>
  <component
    :is="props.as"
    :class="cn(props.tone === 'dune' ? 'bg-dune' : 'bg-sand', props.compact ? 'py-10' : 'py-16 sm:py-24')"
  >
    <div class="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
      <slot />
    </div>
  </component>
</template>

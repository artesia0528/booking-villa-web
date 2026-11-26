<script setup lang="ts">
import { cn } from '~/utils/cn'

const props = withDefaults(defineProps<{
  eyebrow?: string
  title: string
  description?: string
  align?: 'start' | 'center'
}>(), {
  align: 'start',
  eyebrow: undefined,
  description: undefined
})
</script>

<template>
  <div :class="cn(props.align === 'center' && 'mx-auto text-center')">
    <p v-if="props.eyebrow" class="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-lagoon">
      {{ props.eyebrow }}
    </p>
    <h2 class="font-display text-4xl leading-tight text-ink sm:text-5xl">
      {{ props.title }}
    </h2>
    <p v-if="props.description" class="mt-4 max-w-2xl text-base leading-7 text-ink/80" :class="props.align === 'center' && 'mx-auto'">
      {{ props.description }}
    </p>
  </div>
</template>

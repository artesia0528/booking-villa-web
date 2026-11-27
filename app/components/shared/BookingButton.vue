<script setup lang="ts">
import { cn } from '~/utils/cn'

const props = withDefaults(defineProps<{
  to?: string
  label?: string
  variant?: 'primary' | 'secondary' | 'text'
  block?: boolean
  compact?: boolean
}>(), {
  variant: 'primary',
  to: undefined,
  label: undefined
})

const classes = computed(() => cn(
  'inline-flex min-h-11 items-center justify-center rounded-md px-5 text-sm font-semibold transition-colors',
  props.block && 'w-full',
  props.compact && 'px-4',
  props.variant === 'primary' && 'bg-clay-dark text-sand hover:bg-clay',
  props.variant === 'secondary' && 'border border-lagoon text-lagoon hover:bg-lagoon hover:text-sand',
  props.variant === 'text' && 'text-lagoon underline-offset-4 hover:underline'
))
</script>

<template>
  <NuxtLink v-if="props.to" :to="props.to" :class="classes">
    {{ props.label ?? $t('cta.bookDirect') }}
  </NuxtLink>
  <button v-else type="button" :class="classes">
    {{ props.label ?? $t('cta.bookDirect') }}
  </button>
</template>

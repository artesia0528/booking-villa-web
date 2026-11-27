<script setup lang="ts">
import { cn } from '~/utils/cn'

const props = withDefaults(defineProps<{
  number?: string
  label?: string
  block?: boolean
  compact?: boolean
}>(), {
  number: undefined,
  label: undefined
})

const config = useRuntimeConfig()
const href = computed(() => {
  const value = props.number || String(config.public.whatsappNumber ?? '')
  return value ? `https://wa.me/${value.replace(/\D/g, '')}` : ''
})
const classes = computed(() => cn(
  'inline-flex min-h-12 items-center justify-center rounded-full border-[1.5px] border-lagoon px-5 text-[0.9375rem] font-medium text-lagoon transition-colors hover:bg-lagoon hover:text-sand',
  props.block && 'w-full',
  props.compact && 'px-4'
))
</script>

<template>
  <a v-if="href" :href="href" target="_blank" rel="noopener noreferrer" :class="classes">
    {{ props.label ?? $t('cta.askWhatsApp') }}
  </a>
</template>

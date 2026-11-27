<script setup lang="ts">
const props = withDefaults(defineProps<{
  label?: string
}>(), {
  label: undefined
})

const isDev = import.meta.dev
</script>

<template>
  <p v-if="isDev" role="note" class="flex flex-wrap items-baseline gap-2 text-xs leading-5 text-ink/70">
    <span class="rounded-full bg-dune px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-ink">
      {{ $t('placeholder.label') }}
    </span>
    <span>{{ props.label ?? $t('placeholder.content') }}</span>
  </p>
</template>

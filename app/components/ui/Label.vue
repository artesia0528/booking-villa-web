<script setup lang="ts">
const props = defineProps<{
  for?: string
  label?: string
}>()
</script>

<template>
  <label
    :for="props.for"
    class="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-ink/70"
  >
    <slot>{{ props.label }}</slot>
  </label>
</template>

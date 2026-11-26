<script setup lang="ts">
const props = defineProps<{
  for?: string
  label?: string
}>()
</script>

<template>
  <label
    :for="props.for"
    class="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink/80"
  >
    <slot>{{ props.label }}</slot>
  </label>
</template>

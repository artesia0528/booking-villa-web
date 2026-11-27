<script setup lang="ts">
withDefaults(defineProps<{
  title?: string
  description?: string
}>(), {
  title: undefined,
  description: undefined
})
</script>

<template>
  <div role="alert" class="rounded-xl border border-clay/40 bg-sand px-6 py-10">
    <p class="font-display text-2xl text-ink">{{ title ?? $t('error.generic') }}</p>
    <p v-if="description" class="mt-2 max-w-xl text-sm leading-6 text-ink/75">{{ description }}</p>
    <div v-if="$slots.action" class="mt-5 flex flex-wrap gap-3">
      <slot name="action" />
    </div>
    <slot />
  </div>
</template>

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
  <div class="flex min-h-48 flex-col items-center justify-center rounded-xl border border-dune bg-sand px-6 py-10 text-center">
    <p class="font-display text-2xl text-ink">{{ title ?? $t('empty.default') }}</p>
    <p v-if="description" class="mt-2 max-w-md text-sm text-ink/75">{{ description }}</p>
    <div v-if="$slots.default" class="mt-5">
      <slot />
    </div>
  </div>
</template>

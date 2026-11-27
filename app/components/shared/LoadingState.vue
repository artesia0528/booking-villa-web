<script setup lang="ts">
withDefaults(defineProps<{
  label?: string
}>(), {
  label: undefined
})
</script>

<template>
  <div role="status" aria-live="polite" class="rounded-xl border border-dune bg-sand px-6 py-10">
    <div class="space-y-3" aria-hidden="true">
      <div class="h-4 w-2/5 rounded bg-dune" />
      <div class="h-3 w-4/5 rounded bg-dune/70" />
      <div class="h-3 w-3/5 rounded bg-dune/70" />
    </div>
    <p class="mt-6 text-sm font-semibold text-ink/75">{{ label ?? $t('state.loading') }}</p>
  </div>
</template>

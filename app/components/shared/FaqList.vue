<script setup lang="ts">
defineProps<{
  items: Array<{ question: string, answer: string }>
}>()
</script>

<template>
  <div class="divide-y divide-dune border-y border-dune">
    <details v-for="item in items" :key="item.question" class="group">
      <summary class="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-4 text-sm font-semibold text-ink">
        {{ item.question }}
      </summary>
      <p class="pb-5 pr-8 text-sm leading-6 text-ink/75">{{ item.answer }}</p>
    </details>
  </div>
</template>

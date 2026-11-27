<script setup lang="ts">
import { Plus } from '@lucide/vue'

defineProps<{
  items: Array<{ question: string; answer: string }>;
}>();
</script>

<template>
  <div class="space-y-3">
    <details
      v-for="item in items"
      :key="item.question"
      class="group rounded-lg border border-dune bg-sand px-5 transition-colors open:border-lagoon/50 open:bg-dune/30"
    >
      <summary
        class="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-sm font-semibold leading-6 text-ink marker:content-none [&::-webkit-details-marker]:hidden"
      >
        <span>{{ item.question }}</span>
        <span
          aria-hidden="true"
          class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-dune text-lagoon transition-transform group-open:rotate-45"
        >
          <Plus :size="18" />
        </span>
      </summary>
      <p
        class="max-w-2xl border-t border-dune/80 pb-5 pt-4 text-sm leading-7 text-ink/75"
      >
        {{ item.answer }}
      </p>
    </details>
  </div>
</template>

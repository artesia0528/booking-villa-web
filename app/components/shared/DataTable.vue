<script setup lang="ts">
defineProps<{
  columns: ReadonlyArray<{ key: string, label: string }>
}>()
</script>

<template>
  <div class="overflow-x-auto rounded-xl border border-dune bg-sand">
    <table class="w-full min-w-[640px] text-left text-sm text-ink">
      <thead class="bg-dune text-xs uppercase tracking-[0.12em]">
        <tr>
          <th v-for="column in columns" :key="column.key" class="px-4 py-3 font-semibold">
            {{ column.label }}
          </th>
        </tr>
      </thead>
      <tbody class="divide-y divide-dune">
        <slot />
      </tbody>
    </table>
  </div>
</template>

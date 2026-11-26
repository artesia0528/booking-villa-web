<script setup lang="ts">
const props = defineProps<{
  modelValue: string
  options: ReadonlyArray<{ value: string, label: string }>
  label?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <div>
    <label v-if="props.label" class="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink/80">
      {{ props.label }}
    </label>
    <select
      :value="props.modelValue"
      class="h-11 w-full rounded-md border border-dune bg-sand px-3 text-sm text-ink focus-visible:ring-2 focus-visible:ring-lagoon"
      @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
    >
      <option v-for="option in props.options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
  </div>
</template>

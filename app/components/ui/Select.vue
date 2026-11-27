<script setup lang="ts">
import { useId } from 'vue'

const props = defineProps<{
  modelValue: string
  options: ReadonlyArray<{ value: string, label: string }>
  label?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const id = useId()
</script>

<template>
  <div>
    <label v-if="props.label" :for="id" class="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-ink/70">
      {{ props.label }}
    </label>
    <select
      :id="id"
      :value="props.modelValue"
      class="h-12 w-full rounded-sm border border-dune bg-sand px-3 text-sm text-ink focus-visible:border-lagoon focus-visible:ring-2 focus-visible:ring-lagoon/30"
      @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
    >
      <option v-for="option in props.options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
  </div>
</template>

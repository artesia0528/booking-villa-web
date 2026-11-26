<script setup lang="ts">
defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{
  modelValue?: string | number
  type?: 'text' | 'email' | 'password' | 'date' | 'number' | 'tel' | 'url'
  min?: string | number
  max?: string | number
  placeholder?: string
}>(), {
  type: 'text',
  modelValue: undefined,
  min: undefined,
  max: undefined,
  placeholder: undefined
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

function onInput(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <input
    v-bind="$attrs"
    :type="props.type"
    :value="props.modelValue ?? undefined"
    :min="props.min"
    :max="props.max"
    :placeholder="props.placeholder"
    class="h-11 w-full rounded-md border border-dune bg-sand px-3 text-sm text-ink placeholder:text-ink/60 focus-visible:ring-2 focus-visible:ring-lagoon"
    @input="onInput"
  >
</template>

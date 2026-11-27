<script setup lang="ts">
defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{
  modelValue?: string | number
  type?: 'text' | 'email' | 'password' | 'date' | 'number' | 'tel' | 'url'
  min?: string | number
  max?: string | number
  placeholder?: string
  invalid?: boolean
}>(), {
  type: 'text',
  modelValue: undefined,
  min: undefined,
  max: undefined,
  placeholder: undefined,
  invalid: false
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
    :aria-invalid="props.invalid || undefined"
    class="h-12 w-full rounded-sm border border-dune bg-sand px-3 text-sm text-ink placeholder:text-ink/70 focus-visible:border-lagoon focus-visible:ring-2 focus-visible:ring-lagoon/30"
    :class="props.invalid && 'border-clay-dark'"
    @input="onInput"
  >
</template>

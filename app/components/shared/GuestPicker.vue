<script setup lang="ts">
const props = defineProps<{
  adults: number
  children: number
}>()

const emit = defineEmits<{
  'update:adults': [value: number]
  'update:children': [value: number]
}>()

function toCount(value: string) {
  const count = Number(value)
  return Number.isFinite(count) ? Math.max(0, Math.trunc(count)) : 0
}
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-2">
    <div>
      <Label :label="$t('form.adults')" />
      <Input
        type="number"
        min="1"
        max="20"
        :model-value="props.adults"
        @update:model-value="emit('update:adults', Math.max(1, toCount($event)))"
      />
    </div>
    <div>
      <Label :label="$t('form.children')" />
      <Input
        type="number"
        min="0"
        max="20"
        :model-value="props.children"
        @update:model-value="emit('update:children', toCount($event))"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  checkIn: string
  checkOut: string
}>()

const emit = defineEmits<{
  'update:checkIn': [value: string]
  'update:checkOut': [value: string]
}>()
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-2">
    <div>
      <Label :label="$t('form.checkIn')" />
      <Input
        type="date"
        :model-value="props.checkIn"
        @update:model-value="emit('update:checkIn', $event)"
      />
    </div>
    <div>
      <Label :label="$t('form.checkOut')" />
      <Input
        type="date"
        :model-value="props.checkOut"
        :min="props.checkIn"
        @update:model-value="emit('update:checkOut', $event)"
      />
    </div>
  </div>
</template>

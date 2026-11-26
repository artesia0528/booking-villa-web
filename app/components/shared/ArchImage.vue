<script setup lang="ts">
const props = withDefaults(defineProps<{
  src: string
  alt: string
  width?: number
  height?: number
  sizes?: string
  priority?: boolean
}>(), {
  width: 1200,
  height: 1500,
  sizes: '(min-width: 1024px) 50vw, 100vw',
  priority: false
})
</script>

<template>
  <div class="arch-image overflow-hidden bg-dune">
    <NuxtImg
      :src="props.src"
      :alt="props.alt"
      :width="props.width"
      :height="props.height"
      :sizes="props.sizes"
      :priority="props.priority"
      class="h-full w-full object-cover"
    />
  </div>
</template>

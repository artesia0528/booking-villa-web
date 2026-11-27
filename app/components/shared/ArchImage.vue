<script setup lang="ts">
const props = withDefaults(defineProps<{
  src: string
  alt?: string
  width?: number
  height?: number
  sizes?: string
  priority?: boolean
  shape?: 'arch' | 'rounded' | 'none'
}>(), {
  alt: '',
  width: 1200,
  height: 1500,
  sizes: '100vw lg:50vw',
  priority: false,
  shape: 'arch'
})

const shapeClass = computed(() => {
  if (props.shape === 'rounded') return 'rounded-xl'
  if (props.shape === 'none') return ''
  return 'arch-image'
})
</script>

<template>
  <div :class="[shapeClass, 'overflow-hidden bg-dune']">
    <NuxtImg
      :src="props.src"
      :alt="props.alt"
      :width="props.width"
      :height="props.height"
      :sizes="props.sizes"
      :loading="props.priority ? 'eager' : 'lazy'"
      :preload="props.priority ? { fetchPriority: 'high' } : false"
      :fetchpriority="props.priority ? 'high' : undefined"
      decoding="async"
      class="h-full w-full object-cover"
    />
  </div>
</template>

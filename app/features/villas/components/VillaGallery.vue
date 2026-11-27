<script setup lang="ts">
import type { VillaImage } from '#shared/types'

const props = defineProps<{ images: VillaImage[] }>()
const photos = computed(() => props.images.filter((image) => image.mediaType === 'image'))
</script>

<template>
  <div v-if="photos.length" class="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
    <ArchImage
      v-for="(image, index) in photos"
      :key="`${image.url}-${index}`"
      :src="image.url"
      :alt="image.alt ?? $t('placeholder.image')"
      :height="900"
      :sizes="index === 0 ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 25vw, 50vw'"
      :class="index === 0 ? 'col-span-2 row-span-2 h-72 md:h-96' : 'h-36 md:h-48'"
    />
  </div>
  <EmptyState v-else :title="$t('empty.default')" />
</template>

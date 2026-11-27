<script setup lang="ts">
import { ArrowLeft, ArrowRight } from '@lucide/vue'
import type { VillaImage } from '#shared/types'

const props = defineProps<{ images: VillaImage[] }>()
const photos = computed(() => props.images.filter((image) => image.mediaType === 'image'))
const track = ref<HTMLElement | null>(null)

function scroll(direction: -1 | 1) {
  const width = track.value?.clientWidth ?? 0
  track.value?.scrollBy({ left: direction * width * 0.85, behavior: 'smooth' })
}
</script>

<template>
  <div v-if="photos.length" role="region" :aria-label="$t('hub.galleryLabel')">
    <div class="mb-4 flex justify-end gap-3">
      <button
        type="button"
        class="inline-flex size-11 items-center justify-center rounded-full border border-dune text-lg text-ink hover:border-clay-dark"
        :aria-label="$t('hub.galleryPrevious')"
        @click="scroll(-1)"
      >
        <ArrowLeft :size="18" aria-hidden="true" />
      </button>
      <button
        type="button"
        class="inline-flex size-11 items-center justify-center rounded-full border border-dune text-lg text-ink hover:border-clay-dark"
        :aria-label="$t('hub.galleryNext')"
        @click="scroll(1)"
      >
        <ArrowRight :size="18" aria-hidden="true" />
      </button>
    </div>
    <div
      ref="track"
      tabindex="0"
      class="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-1 pb-4"
      @keydown.left.prevent="scroll(-1)"
      @keydown.right.prevent="scroll(1)"
    >
      <figure
        v-for="(image, index) in photos"
        :key="`${image.url}-${index}`"
        tabindex="0"
        class="group relative w-[86vw] shrink-0 snap-start focus:outline-none md:w-[60vw] lg:w-[45vw]"
      >
        <ArchImage
          :src="image.url"
          :alt="image.alt ?? $t('placeholder.image')"
          :height="900"
          sizes="100vw md:60vw lg:45vw"
          :priority="index === 0"
        />
        <figcaption
          v-if="image.caption"
          class="absolute inset-x-3 bottom-3 rounded-xl bg-sand px-4 py-3 text-sm leading-6 text-ink md:translate-y-2 md:opacity-0 md:transition md:duration-200 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100"
        >
          {{ image.caption }}
        </figcaption>
      </figure>
    </div>
  </div>
  <EmptyState v-else :title="$t('empty.default')" />
</template>

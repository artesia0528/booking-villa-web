<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const { t } = useI18n()
const localePath = useLocalePath()

const title = computed(() => props.error.status === 404 ? t('state.notFound') : t('error.generic'))
const description = computed(() => props.error.statusText ?? props.error.statusMessage ?? props.error.message)
</script>

<template>
  <NuxtLayout name="default">
    <main class="flex min-h-[60vh] items-center justify-center px-4 py-16 sm:px-6">
      <div class="w-full max-w-2xl">
        <ErrorState :title="title" :description="description">
          <template #action>
            <Button @click="clearError({ redirect: localePath('/') })">
              {{ t('cta.backHome') }}
            </Button>
          </template>
        </ErrorState>
      </div>
    </main>
  </NuxtLayout>
</template>

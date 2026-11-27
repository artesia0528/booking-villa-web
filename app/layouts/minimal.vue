<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <div class="flex min-h-screen flex-col bg-sand">
    <header class="border-b border-dune">
      <div class="mx-auto flex min-h-16 w-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <NuxtLink :to="localePath('/')" class="flex min-h-11 flex-col justify-center">
          <span class="font-display text-2xl leading-none text-ink">{{ t('app.name') }}</span>
          <span class="mt-1 text-[0.625rem] font-medium uppercase tracking-[0.14em] text-lagoon">{{ t('app.tagline') }}</span>
        </NuxtLink>
        <NuxtLink :to="localePath('/')" class="flex min-h-11 items-center text-sm font-semibold text-lagoon hover:underline">
          {{ t('cta.backHome') }}
        </NuxtLink>
      </div>
    </header>
    <main class="flex-1">
      <slot />
    </main>
  </div>
</template>

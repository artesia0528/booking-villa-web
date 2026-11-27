<script setup lang="ts">
import { Menu, X } from '@lucide/vue'
import { useCurrency } from '~/features/currency'

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const menuOpen = ref(false)
const { displayCurrency } = useCurrency()

const navItems = computed(() => [
  {
    label: t('nav.home'),
    to: localePath('/') as string,
    active: route.path === localePath('/')
  },
  {
    label: t('nav.villas'),
    to: localePath('/villas') as string,
    active: route.path.startsWith(localePath('/villas'))
  }
])

const bookingTarget = computed(() => localePath('/villas'))

watch(() => route.fullPath, () => { menuOpen.value = false })
onKeyStroke('Escape', () => { menuOpen.value = false })
</script>

<template>
  <header class="border-b border-dune bg-sand">
    <div class="mx-auto grid min-h-16 w-full max-w-[1200px] grid-cols-[1fr_auto] items-center gap-4 px-4 sm:px-6 md:min-h-[4.5rem] md:grid-cols-[1fr_auto_1fr] lg:px-8">
      <NuxtLink :to="localePath('/')" class="flex min-h-11 flex-col justify-center" @click="menuOpen = false">
        <span class="font-display text-[1.6rem] leading-none tracking-tight text-ink sm:text-2xl">
          {{ t('app.name') }}
        </span>
        <span class="mt-1 text-[0.625rem] font-medium tracking-[0.14em] text-lagoon uppercase sm:text-[0.65rem]">
          {{ t('app.tagline') }}
        </span>
      </NuxtLink>

      <nav class="hidden items-center justify-center gap-8 md:flex" :aria-label="t('nav.primary')">
        <NuxtLink
          v-for="item in navItems"
          :key="item.label"
          :to="item.to"
          :aria-current="item.active ? 'page' : undefined"
          class="flex min-h-11 items-center border-b-2 border-transparent text-sm font-semibold text-ink/75 transition-colors hover:border-clay hover:text-clay-dark"
          :class="item.active && 'border-clay text-clay-dark'"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="hidden items-center justify-end gap-3 md:flex">
        <CurrencySwitcher v-model="displayCurrency" compact />
        <LanguageSwitcher compact />
        <BookingButton :to="bookingTarget" compact />
      </div>

      <button
        type="button"
        class="flex min-h-11 items-center gap-3 rounded-md border border-dune px-4 text-sm font-semibold text-ink md:hidden"
        :aria-expanded="menuOpen"
        aria-controls="mobile-nav"
        @click="menuOpen = !menuOpen"
      >
        <component :is="menuOpen ? X : Menu" :size="18" aria-hidden="true" />
        {{ menuOpen ? t('nav.close') : t('nav.menu') }}
      </button>
    </div>

    <div v-if="menuOpen" id="mobile-nav" class="border-t border-dune bg-sand md:hidden">
      <nav class="mx-auto flex w-full max-w-[1200px] flex-col px-4 py-4 sm:px-6" :aria-label="t('nav.mobile')">
        <NuxtLink
          v-for="item in navItems"
          :key="item.label"
          :to="item.to"
          :aria-current="item.active ? 'page' : undefined"
          class="flex min-h-12 items-center border-b border-dune text-sm font-semibold text-ink"
          :class="item.active && 'text-clay-dark'"
          @click="menuOpen = false"
        >
          {{ item.label }}
        </NuxtLink>
        <div class="mt-4 flex items-center justify-between gap-4">
          <span class="text-xs font-semibold tracking-[0.14em] text-ink/70 uppercase">
            {{ t('form.language') }}
          </span>
          <LanguageSwitcher compact />
        </div>
        <div class="mt-3 flex items-center justify-between gap-4">
          <span class="text-xs font-semibold tracking-[0.14em] text-ink/70 uppercase">
            {{ t('form.currency') }}
          </span>
          <CurrencySwitcher v-model="displayCurrency" compact />
        </div>
        <BookingButton :to="bookingTarget" block class="mt-4" />
      </nav>
    </div>
  </header>
</template>

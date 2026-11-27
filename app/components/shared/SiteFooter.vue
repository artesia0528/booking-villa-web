<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const links = computed(() => [
  { label: t('nav.home'), to: localePath('/') as string },
  { label: t('nav.villas'), to: localePath('/villas') as string }
])

const bookingTarget = computed(() => localePath('/villas'))
</script>

<template>
  <footer class="border-t border-dune bg-dune/20">
    <div class="mx-auto w-full max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
      <div class="grid gap-10 md:grid-cols-12 md:gap-8">
        <div class="md:col-span-5 lg:col-span-6">
          <p class="font-display text-[1.75rem] leading-none text-ink sm:text-3xl">
            {{ t('app.name') }}
          </p>
          <p class="mt-4 max-w-sm text-sm leading-6 text-ink/75">
            {{ t('footer.note') }}
          </p>
        </div>

        <nav class="md:col-span-3" :aria-label="t('nav.footer')">
          <h2 class="mb-4 text-xs font-semibold tracking-[0.14em] text-ink/70 uppercase">
            {{ t('footer.explore') }}
          </h2>
          <ul class="space-y-1">
            <li v-for="link in links" :key="link.label">
              <NuxtLink
                :to="link.to"
                class="flex min-h-11 items-center text-sm font-semibold text-ink/80 hover:text-clay-dark"
              >
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <div class="md:col-span-4 lg:col-span-3">
          <h2 class="mb-4 text-xs font-semibold tracking-[0.14em] text-ink/70 uppercase">
            {{ t('footer.stay') }}
          </h2>
          <BookingButton :to="bookingTarget" block />
          <div class="mt-4 flex items-center justify-between gap-4">
            <span class="text-xs font-semibold tracking-[0.14em] text-ink/70 uppercase">
              {{ t('form.language') }}
            </span>
            <LanguageSwitcher compact />
          </div>
        </div>
      </div>

      <div class="mt-12 border-t border-dune pt-6">
        <p class="text-xs leading-5 text-ink/70">
          {{ t('footer.preview') }}
        </p>
      </div>
    </div>
  </footer>
</template>

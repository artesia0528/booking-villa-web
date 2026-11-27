<script setup lang="ts">
import { computed } from 'vue'
import LoginForm from '~/features/auth/components/LoginForm.vue'

definePageMeta({ layout: 'admin' })

const route = useRoute()
const { t } = useI18n()

const redirectTo = computed(() => {
  const value = route.query.redirect
  return typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') ? value : '/admin'
})

useHead({ title: computed(() => t('auth.loginTitle')) })
</script>

<template>
  <main class="flex min-h-screen items-center justify-center bg-sand px-4 py-16">
    <Card class="w-full max-w-md p-6 sm:p-8">
      <p class="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-lagoon">
        {{ $t('app.tagline') }}
      </p>
      <h1 class="mb-8 font-display text-3xl text-ink">{{ $t('auth.loginTitle') }}</h1>
      <LoginForm :redirect-to="redirectTo" />
    </Card>
  </main>
</template>

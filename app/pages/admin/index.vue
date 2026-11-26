<script setup lang="ts">
import { computed } from 'vue'
import { authClient } from '~/features/auth/auth-client'
import { useAuth } from '~/features/auth/composables/useAuth'

definePageMeta({ middleware: 'admin' })

const { t } = useI18n()
const localePath = useLocalePath()
const { data: session } = await useAuth()

useHead({ title: computed(() => `${t('nav.admin')} · ${t('app.name')}`) })

async function signOut() {
  await authClient.signOut()
  await navigateTo(localePath({ name: 'admin-login' }))
}
</script>

<template>
  <main class="min-h-screen bg-sand py-16">
    <AppSection>
      <div class="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 class="font-display text-4xl text-ink sm:text-5xl">{{ $t('nav.admin') }}</h1>
          <p v-if="session?.user" class="mt-3 text-sm text-ink/75">
            {{ $t('auth.welcome') }} {{ session.user.email }}
          </p>
        </div>
        <Button variant="secondary" @click="signOut">{{ $t('auth.signOut') }}</Button>
      </div>
      <EmptyState class="mt-10" :title="$t('empty.default')" />
    </AppSection>
  </main>
</template>

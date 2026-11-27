<script setup lang="ts">
import { signOut as signOutAuth, useAuth } from '~/features/auth'

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const { data: session } = await useAuth()

const showHeader = computed(() => !route.path.endsWith('/login'))

async function signOut() {
  await signOutAuth()
  await navigateTo(localePath({ name: 'admin-login' }))
}
</script>

<template>
  <div class="min-h-screen bg-sand">
    <header v-if="showHeader" class="border-b border-dune bg-sand">
      <div class="mx-auto flex min-h-16 w-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <NuxtLink :to="localePath('/admin')" class="flex min-h-11 items-center font-display text-2xl text-ink">
          {{ t('admin.title') }}
        </NuxtLink>
        <div class="flex flex-wrap items-center justify-end gap-3">
          <NuxtLink :to="localePath('/')" class="flex min-h-11 items-center text-sm font-semibold text-lagoon hover:underline">
            {{ t('nav.home') }}
          </NuxtLink>
          <span v-if="session?.user" class="hidden text-xs text-ink/70 sm:inline">
            {{ session.user.email }}
          </span>
          <Button variant="secondary" @click="signOut">{{ t('auth.signOut') }}</Button>
        </div>
      </div>
    </header>
    <slot />
  </div>
</template>

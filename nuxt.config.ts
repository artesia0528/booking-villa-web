import tailwindcss from '@tailwindcss/vite'
import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxt/eslint',
    '@nuxt/hints',
    '@nuxt/image',
    '@nuxt/fonts',
    '@vueuse/nuxt',
    '@nuxtjs/i18n',
    'shadcn-nuxt'
  ],
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  components: {
    dirs: [
      { path: '~/components/ui', pathPrefix: false },
      { path: '~/components/shared', pathPrefix: false },
      { path: '~/features/**/components', pathPrefix: false }
    ]
  },
  imports: {
    dirs: ['~/features/**/composables', '~/features/**/utils']
  },
  i18n: {
    strategy: 'prefix',
    defaultLocale: 'en',
    locales: [
      { code: 'en', name: 'English', language: 'en-US', file: 'en.json' },
      { code: 'id', name: 'Bahasa Indonesia', language: 'id-ID', file: 'id.json' }
    ]
  },
  shadcn: {
    prefix: '',
    componentDir: []
  },
  runtimeConfig: {
    databaseUrl: process.env.DATABASE_URL ?? '',
    betterAuthSecret: process.env.BETTER_AUTH_SECRET ?? '',
    betterAuthUrl: process.env.BETTER_AUTH_URL ?? 'http://localhost:3000',
    xenditSecretKey: process.env.XENDIT_SECRET_KEY ?? '',
    xenditWebhookToken: process.env.XENDIT_WEBHOOK_TOKEN ?? '',
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
      whatsappNumber: process.env.NUXT_PUBLIC_WHATSAPP_NUMBER ?? ''
    }
  },
  nitro: {
    experimental: { tasks: true }
  }
})

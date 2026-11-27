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
  fonts: {
    families: [
      { name: 'Cormorant Garamond', provider: 'google', weights: [500, 600] },
      { name: 'Plus Jakarta Sans', provider: 'google', weights: [400, 500, 600] }
    ]
  },
  i18n: {
    strategy: 'prefix',
    defaultLocale: 'en',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'villa-locale',
      redirectOn: 'root',
      alwaysRedirect: false
    },
    locales: [
      {
        code: 'en',
        name: 'English',
        language: 'en-US',
        files: ['en/common.json', 'en/home.json', 'en/units.json', 'en/booking.json', 'en/faq.json', 'en/seo.json', 'en/admin.json']
      },
      {
        code: 'id',
        name: 'Bahasa Indonesia',
        language: 'id-ID',
        files: ['id/common.json', 'id/home.json', 'id/units.json', 'id/booking.json', 'id/faq.json', 'id/seo.json', 'id/admin.json']
      }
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
    r2AccountId: process.env.NUXT_R2_ACCOUNT_ID ?? '',
    r2AccessKeyId: process.env.NUXT_R2_ACCESS_KEY_ID ?? '',
    r2SecretAccessKey: process.env.NUXT_R2_SECRET_ACCESS_KEY ?? '',
    r2Bucket: process.env.NUXT_R2_BUCKET ?? '',
    r2PublicBaseUrl: process.env.NUXT_R2_PUBLIC_BASE_URL ?? '',
    r2Region: process.env.NUXT_R2_REGION ?? 'auto',
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
      whatsappNumber: process.env.NUXT_PUBLIC_WHATSAPP_NUMBER ?? ''
    }
  },
  nitro: {
    experimental: { tasks: true },
    tasks: {
      'payments:reconcile': { description: 'Reconcile and expire stale payment sessions' },
      'bookings:expire-holds': { description: 'Expire stale booking holds and release availability' },
      'ops:sweep': { description: 'Reconcile payments then expire stale booking holds' }
    },
    scheduledTasks: {
      '*/5 * * * *': 'ops:sweep'
    }
  }
})

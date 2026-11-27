<script setup lang="ts">
import { usePaymentStatus } from '~/features/payments/composables/usePaymentStatus'
import { usePageSeo } from '~/features/seo/composables/usePageSeo'

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const code = computed(() => String(route.params.code ?? ''))
const payment = usePaymentStatus(code.value)

usePageSeo(
  computed(() => `${t('seo.bookingTitle')} · ${t('app.name')}`),
  computed(() => t('seo.bookingDescription'))
)
</script>

<template>
  <main class="bg-sand pb-32">
    <AppSection>
      <NuxtLink :to="localePath('/')" class="text-sm font-semibold text-lagoon hover:underline">
        ← {{ t('cta.backHome') }}
      </NuxtLink>
      <h1 class="mt-8 font-display text-5xl text-ink sm:text-6xl">
        {{ t('booking.title') }}
      </h1>
      <p class="mt-4 max-w-2xl text-base leading-7 text-ink/80">
        {{ t('booking.intro') }}
      </p>
      <div class="mt-10 grid gap-8 lg:grid-cols-2 lg:items-start">
        <BookingSummaryCard v-if="payment.booking.value" :booking="payment.booking.value" />
        <ErrorState
          v-else-if="payment.error.value"
          :title="t('booking.notFound')"
          :description="payment.error.value"
        />
        <EmptyState v-else :title="t('booking.notFound')" />
        <PaymentStatusCard
          v-if="payment.booking.value"
          :booking="payment.booking.value"
          :payment="payment.payment.value"
          :busy="payment.busy.value"
          :can-pay="payment.canPay.value"
          :notice="payment.notice.value"
          @pay="payment.pay()"
        />
      </div>
      <p v-if="payment.error.value && payment.booking.value" role="alert" class="mt-6 text-sm text-clay-dark">
        {{ payment.error.value }}
      </p>
    </AppSection>

    <StickyBookingBar
      v-if="payment.booking.value && payment.canPay.value"
      :price="payment.booking.value.totalIdr"
      currency="IDR"
    >
      <Button :disabled="payment.busy.value" @click="payment.pay()">
        {{ t('cta.payNow') }}
      </Button>
    </StickyBookingBar>
  </main>
</template>

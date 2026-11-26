import { computed, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import type { BookingSummary, PaymentCheckout } from '#shared/types'

export function usePaymentStatus(code: string) {
  const { locale, t } = useI18n()
  const route = useRoute()
  const booking = shallowRef<BookingSummary | null>(null)
  const payment = shallowRef<PaymentCheckout | null>(null)
  const busy = ref(false)
  const error = ref('')
  let timer: ReturnType<typeof setInterval> | undefined

  const notice = computed(() => {
    if (route.query.payment === 'success') return t('booking.returnSuccess')
    if (route.query.payment === 'cancel') return t('booking.returnCancel')
    return ''
  })

  const canPay = computed(() => booking.value?.status === 'hold'
    && payment.value?.status !== 'paid'
    && !busy.value)

  function message(cause: unknown) {
    return (cause as { statusMessage?: string }).statusMessage ?? t('error.generic')
  }

  function stopPolling() {
    if (timer) clearInterval(timer)
    timer = undefined
  }

  function startPolling() {
    if (payment.value?.status === 'pending' && !timer) {
      timer = setInterval(() => { void refresh() }, 5000)
    }
  }

  async function refresh() {
    try {
      const [summary, current] = await Promise.all([
        $fetch<BookingSummary>(`/api/bookings/${code}`),
        $fetch<PaymentCheckout>(`/api/payments/${code}`)
      ])
      booking.value = summary
      payment.value = current
      error.value = ''
    } catch (cause) {
      error.value = message(cause)
    }
  }

  async function pay() {
    busy.value = true
    error.value = ''
    try {
      const checkout = await $fetch<PaymentCheckout>('/api/payments/checkout', {
        method: 'POST',
        body: { code, locale: String(locale.value) }
      })
      payment.value = checkout

      if (!checkout.checkoutUrl) throw new Error(t('error.generic'))
      await navigateTo(checkout.checkoutUrl, { external: true })
    } catch (cause) {
      error.value = message(cause)
    } finally {
      busy.value = false
    }
  }

  watch(() => payment.value?.status, (status) => {
    if (status === 'pending') startPolling()
    else stopPolling()
  })

  onMounted(() => { void refresh() })
  onBeforeUnmount(stopPolling)

  return { booking, payment, busy, error, notice, canPay, refresh, pay }
}

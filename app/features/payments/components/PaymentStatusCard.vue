<script setup lang="ts">
import type { BookingSummary, PaymentCheckout, PaymentStatus } from '#shared/types'

const props = withDefaults(defineProps<{
  booking: BookingSummary
  payment?: PaymentCheckout | null
  busy?: boolean
  canPay?: boolean
  notice?: string
}>(), {
  payment: null,
  busy: false,
  canPay: false,
  notice: ''
})

const emit = defineEmits<{ pay: [] }>()
const { locale, t } = useI18n()
const displayLocale = computed(() => String(locale.value) === 'id' ? 'id-ID' : 'en-US')
const tones: Record<PaymentStatus, 'clay' | 'lagoon' | 'palm' | 'dune'> = {
  pending: 'clay',
  paid: 'palm',
  failed: 'dune',
  expired: 'dune',
  refunded: 'dune'
}

const status = computed(() => props.payment?.status ?? 'pending')
const noteKey = computed(() => {
  if (status.value === 'paid') return 'booking.paymentPaidNote'
  if (status.value === 'failed' || status.value === 'expired') return 'booking.paymentFailedNote'
  return 'booking.paymentPendingNote'
})

function dateTime(value: string | null) {
  if (!value) return '—'
  return new Intl.DateTimeFormat(displayLocale.value, { dateStyle: 'medium', timeStyle: 'short' })
    .format(new Date(value))
}
</script>

<template>
  <Card class="p-6">
    <div class="flex flex-wrap items-center gap-3">
      <h2 class="font-display text-3xl text-ink">
        {{ t('booking.paymentTitle') }}
      </h2>
      <Badge :tone="tones[status]">
        {{ t(`booking.${status}`) }}
      </Badge>
    </div>
    <p class="mt-3 text-sm leading-6 text-ink/80">
      {{ t('booking.paymentIntro') }}
    </p>
    <p v-if="props.notice" role="status" class="mt-4 rounded-md bg-dune p-3 text-sm text-ink">
      {{ props.notice }}
    </p>
    <dl class="mt-5 space-y-3 text-sm">
      <div class="flex justify-between gap-4">
        <dt class="text-ink/70">{{ t('booking.statusLabel') }}</dt>
        <dd class="font-semibold text-ink">{{ t(`booking.${props.booking.status}`) }}</dd>
      </div>
      <div v-if="props.payment?.expiresAt" class="flex justify-between gap-4">
        <dt class="text-ink/70">{{ t('booking.expiresAt') }}</dt>
        <dd class="tabular-nums text-ink">{{ dateTime(props.payment.expiresAt) }}</dd>
      </div>
    </dl>
    <p class="mt-5 text-sm text-ink/80">
      {{ t(noteKey) }}
    </p>
    <Button v-if="props.canPay" class="mt-6 w-full" :disabled="props.busy" @click="emit('pay')">
      {{ props.busy ? t('form.checking') : t('cta.payNow') }}
    </Button>
  </Card>
</template>

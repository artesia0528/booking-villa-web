import { computed, ref, shallowRef, watch, toValue, type MaybeRefOrGetter } from 'vue'
import { BUSINESS_TIMEZONE } from '#shared/constants'
import type { AvailabilityResult, BookingSummary, Quote, QuoteInput, VillaDetail } from '#shared/types'
import type { BookingRequestInput } from '#shared/schemas'

function today() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: BUSINESS_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(new Date())
}

function addDays(date: string, days: number) {
  const value = new Date(`${date}T00:00:00Z`)
  value.setUTCDate(value.getUTCDate() + days)
  return value.toISOString().slice(0, 10)
}

export function useBookingRequest(villaSource: MaybeRefOrGetter<VillaDetail | null>) {
  const villa = computed(() => toValue(villaSource))
  const { t } = useI18n()
  const localePath = useLocalePath()
  const start = today()
  const checkIn = ref(addDays(start, 7))
  const checkOut = ref(addDays(start, 10))
  const adults = ref(2)
  const children = ref(0)
  const guestName = ref('')
  const guestEmail = ref('')
  const guestPhone = ref('')
  const notes = ref('')
  const quote = shallowRef<Quote | null>(null)
  const availability = shallowRef<AvailabilityResult | null>(null)
  const busy = ref(false)
  const error = ref('')
  let request = 0

  const datesValid = computed(() => {
    const detail = villa.value
    return checkIn.value < checkOut.value
      && adults.value >= 1
      && adults.value <= (detail?.maxAdults ?? 20)
      && children.value >= 0
      && children.value <= (detail?.maxChildren ?? 20)
  })

  const canSubmit = computed(() => datesValid.value
    && availability.value?.available === true
    && guestName.value.trim().length >= 2
    && guestEmail.value.includes('@')
    && !busy.value)

  function message(cause: unknown) {
    return (cause as { statusMessage?: string }).statusMessage ?? t('error.generic')
  }

  function quoteInput(): QuoteInput {
    return {
      villaId: villa.value?.id ?? '',
      checkIn: checkIn.value,
      checkOut: checkOut.value,
      adults: adults.value,
      children: children.value
    }
  }

  async function refreshQuote() {
    const current = ++request
    if (!datesValid.value || !villa.value) {
      quote.value = null
      availability.value = null
      return
    }

    busy.value = true
    error.value = ''
    try {
      const input = quoteInput()
      const [priced, slots] = await Promise.all([
        $fetch<Quote>('/api/quotes', { method: 'POST', body: input }),
        $fetch<AvailabilityResult>('/api/availability', { query: input })
      ])
      if (current === request) {
        quote.value = priced
        availability.value = slots
      }
    } catch (cause) {
      if (current === request) error.value = message(cause)
    } finally {
      if (current === request) busy.value = false
    }
  }

  async function submit() {
    if (!canSubmit.value) return
    busy.value = true
    error.value = ''
    const body: BookingRequestInput = {
      ...quoteInput(),
      source: 'website',
      guestName: guestName.value.trim(),
      guestEmail: guestEmail.value.trim(),
      ...(guestPhone.value.trim() && { guestPhone: guestPhone.value.trim() }),
      ...(notes.value.trim() && { notes: notes.value.trim() })
    }

    try {
      const booking = await $fetch<BookingSummary>('/api/bookings', { method: 'POST', body })
      await navigateTo(localePath(`/booking/${booking.code}`))
    } catch (cause) {
      error.value = message(cause)
      busy.value = false
    }
  }

  watch([checkIn, checkOut, adults, children, villa], refreshQuote, { immediate: true })

  return {
    checkIn,
    checkOut,
    adults,
    children,
    guestName,
    guestEmail,
    guestPhone,
    notes,
    quote,
    availability,
    busy,
    error,
    datesValid,
    canSubmit,
    submit
  }
}

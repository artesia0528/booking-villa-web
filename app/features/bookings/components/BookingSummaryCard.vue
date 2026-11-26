<script setup lang="ts">
import type { BookingStatus, BookingSummary } from '#shared/types'

const props = defineProps<{ booking: BookingSummary }>()
const { locale, t } = useI18n()
const displayLocale = computed(() => String(locale.value) === 'id' ? 'id-ID' : 'en-US')
const tones: Record<BookingStatus, 'clay' | 'lagoon' | 'palm' | 'dune'> = {
  hold: 'clay',
  pending_request: 'dune',
  confirmed: 'palm',
  cancelled: 'dune',
  expired: 'dune'
}

function date(value: string) {
  return new Intl.DateTimeFormat(displayLocale.value, { dateStyle: 'medium' })
    .format(new Date(`${value}T00:00:00Z`))
}
</script>

<template>
  <Card class="p-6">
    <div class="flex flex-wrap items-center gap-3">
      <h2 class="font-display text-3xl text-ink">
        {{ props.booking.villaSlug ?? t('app.name') }}
      </h2>
      <Badge :tone="tones[props.booking.status]">
        {{ t(`booking.${props.booking.status}`) }}
      </Badge>
      <SourceBadge :source="props.booking.source" />
    </div>
    <p class="mt-2 text-sm text-ink/70">
      {{ t('booking.reference') }}: <span class="font-semibold tabular-nums">{{ props.booking.code }}</span>
    </p>
    <dl class="mt-6 grid gap-5 sm:grid-cols-2">
      <div>
        <dt class="text-xs font-semibold uppercase tracking-[0.12em] text-ink/70">
          {{ t('form.checkIn') }}
        </dt>
        <dd class="mt-1 text-ink">{{ date(props.booking.checkIn) }}</dd>
      </div>
      <div>
        <dt class="text-xs font-semibold uppercase tracking-[0.12em] text-ink/70">
          {{ t('form.checkOut') }}
        </dt>
        <dd class="mt-1 text-ink">{{ date(props.booking.checkOut) }}</dd>
      </div>
      <div>
        <dt class="text-xs font-semibold uppercase tracking-[0.12em] text-ink/70">
          {{ t('booking.nights') }}
        </dt>
        <dd class="mt-1 text-ink">{{ props.booking.quote.nights }}</dd>
      </div>
      <div>
        <dt class="text-xs font-semibold uppercase tracking-[0.12em] text-ink/70">
          {{ t('booking.guests') }}
        </dt>
        <dd class="mt-1 text-ink">
          {{ props.booking.adults }} + {{ props.booking.children }}
        </dd>
      </div>
    </dl>
    <div class="mt-6 border-t border-dune pt-5">
      <PriceBreakdown
        :lines="props.booking.quote.lines"
        :total="props.booking.totalIdr"
        currency="IDR"
        :locale="displayLocale"
      />
    </div>
  </Card>
</template>

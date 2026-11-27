<script setup lang="ts">
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import type { AvailabilityRange } from '#shared/types'
import { addDays, calendarDayState, isRangeBlocked, nightsBetween } from '#shared/utils/availability'
import { formatDate } from '#shared/utils/format'

const props = withDefaults(defineProps<{
  checkIn: string
  checkOut: string
  minDate?: string
  minNights?: number
  blockedRanges?: AvailabilityRange[]
}>(), {
  minDate: undefined,
  minNights: 1,
  blockedRanges: () => []
})

const emit = defineEmits<{
  'update:checkIn': [value: string]
  'update:checkOut': [value: string]
}>()

const { t, locale } = useI18n()
const today = useState('calendar-today', () => new Date().toISOString().slice(0, 10))
const view = ref((props.checkIn || today.value).slice(0, 7))

const intlLocale = computed(() => locale.value === 'id' ? 'id-ID' : 'en-US')
const monthLabel = computed(() => new Intl.DateTimeFormat(intlLocale.value, {
  month: 'long', year: 'numeric', timeZone: 'UTC'
}).format(new Date(`${view.value}-01T00:00:00Z`)))

const weekdays = computed(() => Array.from({ length: 7 }, (_, index) => new Intl.DateTimeFormat(intlLocale.value, {
  weekday: 'short', timeZone: 'UTC'
}).format(new Date(Date.UTC(2024, 0, 1 + index)))))

const days = computed(() => {
  const first = new Date(`${view.value}-01T00:00:00Z`)
  const offset = (first.getUTCDay() + 6) % 7
  const start = addDays(`${view.value}-01`, -offset)
  return Array.from({ length: 42 }, (_, index) => {
    const date = addDays(start, index)
    return {
      date,
      currentMonth: date.slice(0, 7) === view.value,
      ...calendarDayState(date, today.value, props.blockedRanges)
    }
  })
})

function moveMonth(step: number) {
  const date = new Date(`${view.value}-01T00:00:00Z`)
  date.setUTCMonth(date.getUTCMonth() + step)
  view.value = date.toISOString().slice(0, 7)
}

function disabled(date: string, isPast: boolean, isBlocked: boolean) {
  return isPast || isBlocked || Boolean(props.minDate && date < props.minDate)
}

function selectDate(date: string) {
  if (!props.checkIn || (props.checkIn && props.checkOut)) {
    emit('update:checkIn', date)
    emit('update:checkOut', '')
    return
  }
  if (date <= props.checkIn) {
    emit('update:checkIn', date)
    emit('update:checkOut', '')
    return
  }
  if (nightsBetween(props.checkIn, date) < props.minNights) return
  if (isRangeBlocked(props.checkIn, date, props.blockedRanges)) return
  emit('update:checkOut', date)
}

function dayLabel(day: { date: string, isBlocked: boolean }) {
  return `${formatDate(day.date, locale.value === 'id' ? 'id' : 'en')}${day.isBlocked ? ` — ${t('form.blocked')}` : ''}`
}
</script>

<template>
  <div class="rounded-xl border border-dune bg-sand p-4 sm:p-5">
    <div class="mb-4 flex items-center justify-between gap-3">
      <button type="button" class="inline-flex size-11 items-center justify-center rounded-full border border-dune text-ink hover:border-lagoon" :aria-label="t('form.previousMonth')" @click="moveMonth(-1)">
        <ChevronLeft :size="18" aria-hidden="true" />
      </button>
      <p class="text-sm font-semibold text-ink" aria-live="polite">{{ monthLabel }}</p>
      <button type="button" class="inline-flex size-11 items-center justify-center rounded-full border border-dune text-ink hover:border-lagoon" :aria-label="t('form.nextMonth')" @click="moveMonth(1)">
        <ChevronRight :size="18" aria-hidden="true" />
      </button>
    </div>
    <div class="grid grid-cols-7 gap-1 text-center text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-ink/70" aria-hidden="true">
      <span v-for="day in weekdays" :key="day">{{ day }}</span>
    </div>
    <div class="mt-2 grid grid-cols-7 gap-1" role="grid" :aria-label="t('form.selectDates')">
      <button
        v-for="day in days"
        :key="day.date"
        type="button"
        role="gridcell"
        class="flex min-h-11 items-center justify-center rounded-sm text-sm text-ink transition-colors hover:bg-dune disabled:cursor-not-allowed disabled:text-ink/40 disabled:line-through"
        :class="[
          !day.currentMonth && 'opacity-50',
          day.isToday && 'ring-2 ring-lagoon/60',
          day.date === checkIn && 'bg-clay-dark text-sand hover:bg-clay-dark',
          day.date === checkOut && 'bg-lagoon text-sand hover:bg-lagoon',
          checkIn && checkOut && day.date > checkIn && day.date < checkOut && 'bg-dune'
        ]"
        :disabled="disabled(day.date, day.isPast, day.isBlocked)"
        :aria-label="dayLabel(day)"
        :aria-selected="day.date === checkIn || day.date === checkOut"
        @click="selectDate(day.date)"
      >
        {{ Number(day.date.slice(-2)) }}
      </button>
    </div>
    <p class="mt-4 text-xs leading-5 text-ink/70">{{ t('form.minNights', { count: props.minNights }) }}</p>
  </div>
</template>

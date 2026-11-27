<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import type { BookingStatus } from '#shared/types'
import type { AdminBookingSummary } from '#shared/types/admin'
import { formatMoney } from '~/utils/format'

const props = defineProps<{
  items: AdminBookingSummary[]
}>()

const emit = defineEmits<{
  confirm: [code: string]
  cancel: [code: string]
}>()

const { t } = useI18n()
const localePath = useLocalePath()

const columns = computed(() => [
  { key: 'reference', label: t('booking.reference') },
  { key: 'guest', label: t('admin.guest') },
  { key: 'villa', label: t('admin.villa') },
  { key: 'dates', label: t('admin.dates') },
  { key: 'source', label: t('admin.source') },
  { key: 'status', label: t('admin.status') },
  { key: 'total', label: t('form.total') },
  { key: 'actions', label: t('admin.actions') }
])

function tone(status: BookingStatus) {
  if (status === 'confirmed') return 'palm' as const
  if (status === 'hold' || status === 'pending_request') return 'clay' as const
  return 'dune' as const
}

function shortCode(code: string) {
  return code.slice(0, 8)
}
</script>

<template>
  <DataTable :columns="columns">
    <tr v-for="booking in props.items" :key="booking.code">
      <td class="px-4 py-3">
        <NuxtLink
          class="font-semibold text-lagoon hover:underline"
          :to="localePath(`/admin/bookings/${booking.code}`)"
        >
          {{ shortCode(booking.code) }}
        </NuxtLink>
      </td>
      <td class="px-4 py-3">
        <span class="block text-ink">{{ booking.guestName }}</span>
        <span class="block text-xs text-ink/70">{{ booking.guestEmail }}</span>
      </td>
      <td class="px-4 py-3 text-ink">{{ booking.villaName }}</td>
      <td class="px-4 py-3 text-ink">
        {{ booking.checkIn }}
        <ArrowRight class="mx-1 inline size-3.5 align-[-0.2em] text-ink/70" aria-hidden="true" />
        {{ booking.checkOut }}
      </td>
      <td class="px-4 py-3"><SourceBadge :source="booking.source" /></td>
      <td class="px-4 py-3"><Badge :tone="tone(booking.status)">{{ t(`booking.${booking.status}`) }}</Badge></td>
      <td class="px-4 py-3 tabular-nums text-ink">{{ formatMoney(booking.totalIdr) }}</td>
      <td class="px-4 py-3">
        <div class="flex flex-wrap gap-2">
          <Button
            v-if="booking.status === 'pending_request'"
            size="compact"
            @click="emit('confirm', booking.code)"
          >
            {{ t('admin.confirm') }}
          </Button>
          <Button
            v-if="!['cancelled', 'expired'].includes(booking.status)"
            size="compact"
            variant="secondary"
            @click="emit('cancel', booking.code)"
          >
            {{ t('admin.cancel') }}
          </Button>
        </div>
      </td>
    </tr>
  </DataTable>
</template>

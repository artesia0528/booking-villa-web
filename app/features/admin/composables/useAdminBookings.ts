import { reactive, ref, shallowRef } from 'vue'
import type { BookingSource, BookingStatus } from '#shared/types'
import type { AdminBookingDetail, AdminBookingList } from '#shared/types/admin'

type BookingAction = 'confirm' | 'cancel'

export function useAdminBookings() {
  const { t } = useI18n()
  const list = shallowRef<AdminBookingList>({ items: [], total: 0, limit: 20, offset: 0 })
  const detail = shallowRef<AdminBookingDetail | null>(null)
  const filters = reactive({
    status: '' as BookingStatus | '',
    source: '' as BookingSource | '',
    limit: 20,
    offset: 0
  })
  const busy = ref(false)
  const error = ref('')

  function message(cause: unknown) {
    return (cause as { statusMessage?: string }).statusMessage ?? t('error.generic')
  }

  async function loadList() {
    busy.value = true
    try {
      list.value = await $fetch<AdminBookingList>('/api/admin/bookings', {
        query: {
          status: filters.status || undefined,
          source: filters.source || undefined,
          limit: filters.limit,
          offset: filters.offset
        }
      })
      error.value = ''
    } catch (cause) {
      error.value = message(cause)
    } finally {
      busy.value = false
    }
  }

  async function loadDetail(code: string) {
    busy.value = true
    try {
      detail.value = await $fetch<AdminBookingDetail>(`/api/admin/bookings/${code}`)
      error.value = ''
    } catch (cause) {
      error.value = message(cause)
    } finally {
      busy.value = false
    }
  }

  async function update(code: string, action: BookingAction) {
    busy.value = true
    try {
      await $fetch(`/api/admin/bookings/${code}/${action}`, { method: 'POST' })
      await Promise.all([loadList(), loadDetail(code)])
      error.value = ''
    } catch (cause) {
      error.value = message(cause)
    } finally {
      busy.value = false
    }
  }

  return { list, detail, filters, busy, error, loadList, loadDetail, update }
}

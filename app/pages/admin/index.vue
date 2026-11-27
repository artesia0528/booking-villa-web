<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { useAdminBookings } from '~/features/admin/composables/useAdminBookings'

definePageMeta({ middleware: 'admin', layout: 'admin' })

const { t } = useI18n()
const admin = useAdminBookings()

useHead({
  title: t('admin.title'),
  meta: [{ name: 'robots', content: 'noindex,nofollow' }]
})

const statusOptions = computed(() => [
  { value: '', label: t('admin.all') },
  ...(['hold', 'pending_request', 'confirmed', 'cancelled', 'expired'] as const)
    .map(value => ({ value, label: t(`booking.${value}`) }))
])

const sourceOptions = computed(() => [
  { value: '', label: t('admin.all') },
  ...(['website', 'whatsapp', 'booking_com'] as const)
    .map(value => ({ value, label: t(`source.${value}`) }))
])

function runAction(code: string, action: 'confirm' | 'cancel') {
  if (action === 'cancel' && !window.confirm(t('admin.cancelQuestion'))) return
  void admin.update(code, action)
}

function move(offset: number) {
  admin.filters.offset = Math.max(0, offset)
  void admin.loadList()
}

watch(() => [admin.filters.status, admin.filters.source], () => {
  admin.filters.offset = 0
  void admin.loadList()
})

onMounted(() => { void admin.loadList() })
</script>

<template>
  <main class="min-h-screen bg-sand py-16">
    <AppSection>
      <h1 class="font-display text-4xl text-ink sm:text-5xl">{{ t('admin.title') }}</h1>

      <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:max-w-xl">
        <Select v-model="admin.filters.status" :label="t('admin.status')" :options="statusOptions" />
        <Select v-model="admin.filters.source" :label="t('admin.source')" :options="sourceOptions" />
      </div>

      <ErrorState v-if="admin.error.value" class="mt-8" :description="admin.error.value" />

      <div v-else-if="admin.busy.value && !admin.list.value.items.length" class="mt-8">
        <LoadingState />
      </div>

      <div v-else class="mt-8">
        <AdminBookingTable
          v-if="admin.list.value.items.length"
          :items="admin.list.value.items"
          @confirm="runAction($event, 'confirm')"
          @cancel="runAction($event, 'cancel')"
        />
        <EmptyState v-else :title="t('admin.noBookings')" />
      </div>

      <div class="mt-6 flex items-center justify-between gap-4 text-sm text-ink/80">
        <Button
          variant="secondary"
          :disabled="admin.busy.value || admin.filters.offset === 0"
          @click="move(admin.filters.offset - admin.filters.limit)"
        >
          {{ t('admin.previous') }}
        </Button>
        <span>{{ admin.list.value.total }} {{ t('admin.bookings') }}</span>
        <Button
          variant="secondary"
          :disabled="admin.busy.value || admin.filters.offset + admin.filters.limit >= admin.list.value.total"
          @click="move(admin.filters.offset + admin.filters.limit)"
        >
          {{ t('admin.next') }}
        </Button>
      </div>
    </AppSection>
  </main>
</template>

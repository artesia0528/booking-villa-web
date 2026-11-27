<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import type { AdminBookingDetail } from '#shared/types/admin'

const props = defineProps<{
  booking: AdminBookingDetail | null
  busy: boolean
}>()

const emit = defineEmits<{
  confirm: [code: string]
  cancel: [code: string]
}>()

const { t } = useI18n()
</script>

<template>
  <Card v-if="props.booking" class="space-y-6 p-6">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <h2 class="font-display text-3xl text-ink">{{ t('admin.detailTitle') }}</h2>
      <div class="flex flex-wrap gap-2">
        <Badge>{{ props.booking.code }}</Badge>
        <SourceBadge :source="props.booking.source" />
      </div>
    </div>

    <dl class="grid gap-4 text-sm sm:grid-cols-2">
      <div>
        <dt class="text-ink/70">{{ t('admin.guest') }}</dt>
        <dd class="font-semibold text-ink">{{ props.booking.guestName }}</dd>
        <dd class="text-ink/80">{{ props.booking.guestEmail }}</dd>
        <dd v-if="props.booking.guestPhone" class="text-ink/80">{{ props.booking.guestPhone }}</dd>
      </div>
      <div>
        <dt class="text-ink/70">{{ t('admin.villa') }}</dt>
        <dd class="font-semibold text-ink">{{ props.booking.villaName }}</dd>
        <dd class="text-ink/80">{{ props.booking.villaSlug }}</dd>
      </div>
      <div>
        <dt class="text-ink/70">{{ t('admin.dates') }}</dt>
        <dd class="font-semibold text-ink">
          {{ props.booking.checkIn }}
          <ArrowRight class="mx-1 inline size-3.5 align-[-0.2em] text-ink/70" aria-hidden="true" />
          {{ props.booking.checkOut }}
        </dd>
        <dd class="text-ink/80">
          {{ props.booking.adults }} {{ t('form.adults').toLowerCase() }},
          {{ props.booking.children }} {{ t('form.children').toLowerCase() }}
        </dd>
      </div>
      <div>
        <dt class="text-ink/70">{{ t('admin.status') }}</dt>
        <dd class="font-semibold text-ink">{{ t(`booking.${props.booking.status}`) }}</dd>
        <dd class="text-ink/80">
          {{ t('booking.paymentTitle') }}: {{ t(`booking.${props.booking.paymentStatus ?? 'pending'}`) }}
        </dd>
      </div>
    </dl>

    <p v-if="props.booking.notes" class="rounded-lg bg-dune/60 p-4 text-sm text-ink/80">
      {{ props.booking.notes }}
    </p>

    <div>
      <h3 class="mb-4 font-display text-2xl text-ink">{{ t('admin.breakdown') }}</h3>
      <PriceBreakdown :lines="props.booking.lines" :total="props.booking.totalIdr" />
    </div>

    <div class="flex flex-wrap gap-3">
      <Button
        v-if="props.booking.status === 'pending_request'"
        :disabled="props.busy"
        @click="emit('confirm', props.booking.code)"
      >
        {{ t('admin.confirm') }}
      </Button>
      <Button
        v-if="!['cancelled', 'expired'].includes(props.booking.status)"
        :disabled="props.busy"
        variant="secondary"
        @click="emit('cancel', props.booking.code)"
      >
        {{ t('admin.cancel') }}
      </Button>
    </div>
  </Card>
  <EmptyState v-else :title="t('admin.emptyDetail')" />
</template>

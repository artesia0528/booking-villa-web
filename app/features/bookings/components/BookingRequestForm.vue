<script setup lang="ts">
import { toRef, watch } from 'vue'
import type { Quote, VillaDetail } from '#shared/types'
import { useBookingRequest } from '../composables/useBookingRequest'

const props = defineProps<{ villa: VillaDetail }>()
const emit = defineEmits<{ quote: [value: Quote | null] }>()
const { locale } = useI18n()
const request = useBookingRequest(toRef(props, 'villa'))
const displayLocale = computed(() => String(locale.value) === 'id' ? 'id-ID' : 'en-US')

watch(request.quote, (value) => emit('quote', value), { immediate: true })
</script>

<template>
  <form class="grid gap-8 lg:grid-cols-[1.1fr_.9fr]" @submit.prevent="request.submit()">
    <Card class="p-6">
      <h2 class="font-display text-3xl text-ink">
        {{ $t('cta.bookDirect') }}
      </h2>
      <div class="mt-6 space-y-6">
        <DateRangePicker
          v-model:check-in="request.checkIn.value"
          v-model:check-out="request.checkOut.value"
        />
        <GuestPicker
          v-model:adults="request.adults.value"
          v-model:children="request.children.value"
        />
        <div>
          <Label for="guest-name" :label="$t('form.guestName')" />
          <Input id="guest-name" v-model="request.guestName.value" required autocomplete="name" />
        </div>
        <div>
          <Label for="guest-email" :label="$t('form.guestEmail')" />
          <Input id="guest-email" v-model="request.guestEmail.value" type="email" required autocomplete="email" />
        </div>
        <div>
          <Label for="guest-phone" :label="$t('form.guestPhone')" />
          <Input id="guest-phone" v-model="request.guestPhone.value" type="tel" autocomplete="tel" />
        </div>
        <div>
          <Label for="guest-notes" :label="$t('form.notes')" />
          <textarea
            id="guest-notes"
            v-model="request.notes.value"
            rows="3"
            maxlength="1000"
            class="min-h-11 w-full rounded-md border border-dune bg-sand px-3 py-2 text-sm text-ink placeholder:text-ink/60 focus-visible:ring-2 focus-visible:ring-lagoon"
          />
        </div>
        <Button type="submit" :disabled="!request.canSubmit.value" class="w-full">
          {{ request.busy.value ? $t('form.creating') : $t('cta.bookDirect') }}
        </Button>
        <p v-if="request.error.value" role="alert" class="text-sm text-clay-dark">
          {{ request.error.value }}
        </p>
      </div>
    </Card>

    <aside class="space-y-4">
      <Card class="p-6">
        <h3 class="font-display text-2xl text-ink">
          {{ $t('form.total') }}
        </h3>
        <div v-if="request.quote.value" class="mt-5">
          <PriceBreakdown
            :lines="request.quote.value.lines"
            :total="request.quote.value.totalIdr"
            currency="IDR"
            :locale="displayLocale"
          />
          <Badge v-if="!request.quote.value.isVerified" tone="clay" class="mt-5">
            {{ $t('placeholder.pricing') }}
          </Badge>
        </div>
        <p v-else class="mt-5 text-sm leading-6 text-ink/80">
          {{ $t('availability.quoteNeeded') }}
        </p>
      </Card>
      <Card v-if="request.availability.value" class="p-5">
        <p :class="request.availability.value.available ? 'text-palm' : 'text-clay-dark'" class="text-sm font-semibold">
          {{ request.availability.value.available ? $t('availability.available') : $t('availability.unavailable') }}
        </p>
      </Card>
    </aside>
  </form>
</template>

<script setup lang="ts">
import { ArrowLeft } from '@lucide/vue'
import { onMounted } from 'vue'
import { useAdminBookings } from '~/features/admin/composables/useAdminBookings'

definePageMeta({ middleware: 'admin', layout: 'admin' })

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const code = computed(() => String(route.params.code ?? ''))
const admin = useAdminBookings()

useHead({
  title: `${t('admin.detailTitle')} · ${t('app.name')}`,
  meta: [{ name: 'robots', content: 'noindex,nofollow' }]
})

function runAction(action: 'confirm' | 'cancel') {
  if (action === 'cancel' && !window.confirm(t('admin.cancelQuestion'))) return
  void admin.update(code.value, action)
}

onMounted(() => { void admin.loadDetail(code.value) })
</script>

<template>
  <main class="min-h-screen bg-sand py-16">
    <AppSection>
      <NuxtLink :to="localePath('/admin')" class="text-sm font-semibold text-lagoon hover:underline">
        <ArrowLeft class="inline size-4 align-[-0.2em]" aria-hidden="true" />
        {{ t('admin.back') }}
      </NuxtLink>
      <ErrorState v-if="admin.error.value" class="mt-8" :description="admin.error.value" />
      <div class="mt-8">
        <AdminBookingDetail
          :booking="admin.detail.value"
          :busy="admin.busy.value"
          @confirm="runAction('confirm')"
          @cancel="runAction('cancel')"
        />
      </div>
    </AppSection>
  </main>
</template>

<script setup lang="ts">
import { loginSchema } from '#shared/schemas'
import { authClient } from '../auth-client'

const props = withDefaults(defineProps<{
  redirectTo?: string
}>(), {
  redirectTo: '/admin'
})

const { t } = useI18n()
const form = reactive({ email: '', password: '' })
const error = ref('')
const pending = ref(false)

async function submit() {
  error.value = ''
  const parsed = loginSchema.safeParse(form)

  if (!parsed.success) {
    error.value = t('auth.failed')
    return
  }

  pending.value = true

  try {
    await authClient.signIn.email(parsed.data, {
      onError: (context) => {
        error.value = context.error.message || t('auth.failed')
      }
    })

    if (!error.value) {
      await navigateTo(props.redirectTo)
    }
  }
  catch {
    error.value = t('auth.failed')
  }
  finally {
    pending.value = false
  }
}
</script>

<template>
  <form class="grid gap-5" novalidate @submit.prevent="submit">
    <div>
      <Label for="email" :label="$t('auth.email')" />
      <Input id="email" v-model="form.email" type="email" autocomplete="email" required />
    </div>
    <div>
      <Label for="password" :label="$t('auth.password')" />
      <Input id="password" v-model="form.password" type="password" autocomplete="current-password" required />
    </div>
    <p v-if="error" role="alert" class="text-sm text-clay-dark">{{ error }}</p>
    <Button type="submit" :disabled="pending">
      {{ pending ? $t('auth.signingIn') : $t('auth.signIn') }}
    </Button>
  </form>
</template>

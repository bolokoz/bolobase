<script setup lang="ts">
import { z } from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'

definePageMeta({
  layout: 'auth',
  auth: 'guest'
})

useSeoMeta({
  title: 'Login',
  description: 'Sign in to open the protected dashboard.'
})

const route = useRoute()
const toast = useToast()
const { signIn } = useUserSession()

const schema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(8, 'Use at least 8 characters')
})

type Schema = z.output<typeof schema>

const fields = [{
  name: 'email',
  type: 'text' as const,
  label: 'Email',
  placeholder: 'founder@company.com',
  required: true
}, {
  name: 'password',
  type: 'password' as const,
  label: 'Password',
  placeholder: '••••••••',
  required: true
}]

function getSafeRedirect() {
  const redirect = route.query.redirect

  if (typeof redirect !== 'string' || !redirect.startsWith('/') || redirect.startsWith('//')) {
    return '/dashboard'
  }

  return redirect
}

async function onSubmit(event: FormSubmitEvent<Schema>) {
  try {
    await signIn.email(event.data, {
      onSuccess: () => navigateTo(getSafeRedirect())
    })
  } catch (error) {
    toast.add({
      title: 'Unable to sign in',
      description: error instanceof Error ? error.message : 'Check your credentials and auth adapter.'
    })
  }
}
</script>

<template>
  <UAuthForm
    title="Welcome back"
    icon="i-lucide-lock"
    :fields="fields"
    :schema="schema"
    @submit="onSubmit"
  >
    <template #description>
      New here?
      <ULink to="/signup" class="font-medium text-primary">
        Create an account
      </ULink>
    </template>

    <template #footer>
      This form uses `useUserSession().signIn.email()` from `@onmax/nuxt-better-auth`.
    </template>
  </UAuthForm>
</template>

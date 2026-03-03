<script setup lang="ts">
import { z } from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'

definePageMeta({
  layout: 'auth',
  auth: 'guest'
})

useSeoMeta({
  title: 'Sign up',
  description: 'Create an account and open the dashboard.'
})

const toast = useToast()
const { signUp } = useUserSession()

const schema = z.object({
  name: z.string().min(2, 'Enter your full name'),
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(8, 'Use at least 8 characters')
})

type Schema = z.output<typeof schema>

const fields = [{
  name: 'name',
  type: 'text' as const,
  label: 'Name',
  placeholder: 'Jamie Rivera',
  required: true
}, {
  name: 'email',
  type: 'text' as const,
  label: 'Email',
  placeholder: 'jamie@company.com',
  required: true
}, {
  name: 'password',
  type: 'password' as const,
  label: 'Password',
  placeholder: '••••••••',
  required: true
}]

async function onSubmit(event: FormSubmitEvent<Schema>) {
  try {
    await signUp.email(event.data, {
      onSuccess: () => navigateTo('/dashboard')
    })
  } catch (error) {
    toast.add({
      title: 'Unable to create account',
      description: error instanceof Error ? error.message : 'Verify your Better Auth adapter and try again.'
    })
  }
}
</script>

<template>
  <UAuthForm
    title="Create your workspace"
    :submit="{ label: 'Create account' }"
    :fields="fields"
    :schema="schema"
    @submit="onSubmit"
  >
    <template #description>
      Already have an account?
      <ULink to="/login" class="font-medium text-primary">
        Sign in
      </ULink>
    </template>

    <template #footer>
      After signup, the auth guest redirect sends users into `/dashboard`.
    </template>
  </UAuthForm>
</template>

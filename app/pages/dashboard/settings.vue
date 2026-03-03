<script setup lang="ts">
const { user, signOut } = useUserSession()
const userName = computed(() => user.value?.name || 'Signed in user')
const userEmail = computed(() => user.value?.email || 'No email available yet')

const displayName = ref(user.value?.name || '')
const email = ref(user.value?.email || '')
const toast = useToast()

function saveSettings() {
  toast.add({
    title: 'Saved locally',
    description: 'Replace this demo handler with your own persistence.'
  })
}
</script>

<template>
  <UDashboardPanel id="dashboard-settings">
    <template #header>
      <UDashboardNavbar title="Settings">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>
      </UDashboardNavbar>
    </template>

    <template #body>
      <div class="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <UCard>
          <template #header>
            <div>
              <p class="font-semibold text-highlighted">
                Workspace profile
              </p>
              <p class="text-sm text-toned">
                Demo form for account-level settings.
              </p>
            </div>
          </template>

          <div class="space-y-4">
            <UFormField label="Display name">
              <UInput v-model="displayName" />
            </UFormField>

            <UFormField label="Email">
              <UInput v-model="email" type="email" />
            </UFormField>

            <UButton @click="saveSettings">
              Save changes
            </UButton>
          </div>
        </UCard>

        <UCard>
          <template #header>
            <div>
              <p class="font-semibold text-highlighted">
                Session actions
              </p>
              <p class="text-sm text-toned">
                Auth state comes from Better Auth.
              </p>
            </div>
          </template>

          <div class="space-y-4">
            <div class="rounded-lg border border-default p-4">
              <p class="font-medium text-highlighted">
                {{ userName }}
              </p>
              <p class="mt-1 text-sm text-toned">
                {{ userEmail }}
              </p>
            </div>

            <UButton
              color="neutral"
              variant="outline"
              icon="i-lucide-log-out"
              @click="signOut({ redirect: '/login' })"
            >
              Sign out
            </UButton>
          </div>
        </UCard>
      </div>
    </template>
  </UDashboardPanel>
</template>

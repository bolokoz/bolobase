<script setup lang="ts">
const messages = [{
  subject: 'Enterprise upgrade requested',
  preview: 'The prospect wants SSO and role mapping before signing.',
  receivedAt: '08:45'
}, {
  subject: 'Billing export delivered',
  preview: 'Finance confirmed the quarterly export format works.',
  receivedAt: '09:20'
}, {
  subject: 'Support backlog cleared',
  preview: 'No unresolved P1 or P2 issues remain.',
  receivedAt: '10:05'
}]
</script>

<template>
  <UDashboardPanel id="dashboard-inbox">
    <template #header>
      <UDashboardNavbar title="Inbox">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>
      </UDashboardNavbar>
    </template>

    <template #body>
      <div class="space-y-4">
        <UCard v-for="message in messages" :key="message.subject">
          <div class="flex items-start justify-between gap-4">
            <div>
              <p class="font-medium text-highlighted">
                {{ message.subject }}
              </p>
              <p class="mt-1 text-sm text-toned">
                {{ message.preview }}
              </p>
            </div>

            <span class="text-xs text-muted">
              {{ message.receivedAt }}
            </span>
          </div>
        </UCard>
      </div>
    </template>
  </UDashboardPanel>
</template>

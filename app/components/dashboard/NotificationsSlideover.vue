<script setup lang="ts">
const { isNotificationsSlideoverOpen } = useDashboard()

const notifications = [{
  id: 1,
  title: 'Trial converted',
  body: 'A new workspace upgraded after onboarding.',
  time: '4m ago',
  unread: true
}, {
  id: 2,
  title: 'Billing review',
  body: 'Quarterly billing export is ready.',
  time: '26m ago',
  unread: true
}, {
  id: 3,
  title: 'Support cleared',
  body: 'No open escalations remain.',
  time: '1h ago',
  unread: false
}]
</script>

<template>
  <USlideover
    v-model:open="isNotificationsSlideoverOpen"
    title="Notifications"
  >
    <template #body>
      <div class="flex flex-col gap-3">
        <NuxtLink
          v-for="notification in notifications"
          :key="notification.id"
          to="/dashboard/inbox"
          class="rounded-lg border border-default p-4 transition-colors hover:bg-elevated/50"
        >
          <div class="flex items-start gap-3">
            <span
              class="mt-1.5 size-2 shrink-0 rounded-full"
              :class="notification.unread ? 'bg-primary' : 'bg-muted'"
            />

            <div class="min-w-0 flex-1">
              <div class="flex items-center justify-between gap-3">
                <p class="truncate font-medium text-highlighted">
                  {{ notification.title }}
                </p>
                <span class="text-xs text-muted">
                  {{ notification.time }}
                </span>
              </div>

              <p class="mt-1 text-sm text-toned">
                {{ notification.body }}
              </p>
            </div>
          </div>
        </NuxtLink>
      </div>
    </template>
  </USlideover>
</template>

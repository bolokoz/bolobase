<script setup lang="ts">
const segments = [{
  title: 'Activation',
  value: '74%',
  detail: 'Users finishing setup in the first session.'
}, {
  title: 'Expansion',
  value: '$9.6k',
  detail: 'Open upsell pipeline from current accounts.'
}, {
  title: 'Retention',
  value: '96.4%',
  detail: 'Customers retained over the last 30 days.'
}]
</script>

<template>
  <UDashboardPanel id="dashboard-analytics">
    <template #header>
      <UDashboardNavbar title="Analytics">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>
      </UDashboardNavbar>
    </template>

    <template #body>
      <div class="grid gap-4 lg:grid-cols-3">
        <UCard v-for="segment in segments" :key="segment.title">
          <p class="text-sm text-toned">
            {{ segment.title }}
          </p>
          <p class="mt-2 text-3xl font-semibold text-highlighted">
            {{ segment.value }}
          </p>
          <p class="mt-2 text-sm text-muted">
            {{ segment.detail }}
          </p>
        </UCard>
      </div>
    </template>
  </UDashboardPanel>
</template>

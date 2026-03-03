<script setup lang="ts">
const customers = [{
  name: 'Northstar Labs',
  plan: 'Growth',
  status: 'Healthy'
}, {
  name: 'Acme Ops',
  plan: 'Scale',
  status: 'Needs attention'
}, {
  name: 'Signal Foundry',
  plan: 'Starter',
  status: 'New'
}]
</script>

<template>
  <UDashboardPanel id="dashboard-customers">
    <template #header>
      <UDashboardNavbar title="Customers">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>
      </UDashboardNavbar>
    </template>

    <template #body>
      <div class="space-y-4">
        <UCard v-for="customer in customers" :key="customer.name">
          <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p class="font-medium text-highlighted">
                {{ customer.name }}
              </p>
              <p class="text-sm text-toned">
                {{ customer.plan }} plan
              </p>
            </div>

            <UBadge
              :label="customer.status"
              :color="customer.status === 'Healthy' ? 'success' : customer.status === 'New' ? 'primary' : 'warning'"
              variant="subtle"
            />
          </div>
        </UCard>
      </div>
    </template>
  </UDashboardPanel>
</template>

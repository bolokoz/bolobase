<script setup lang="ts">
const { isNotificationsSlideoverOpen } = useDashboard()

const metrics = [{
  label: 'MRR',
  value: '$48,320',
  change: '+12%'
}, {
  label: 'Active workspaces',
  value: '128',
  change: '+8%'
}, {
  label: 'Trials converting',
  value: '31%',
  change: '+4%'
}, {
  label: 'Support SLA',
  value: '99.1%',
  change: 'On target'
}]
</script>

<template>
  <UDashboardPanel id="dashboard-home">
    <template #header>
      <UDashboardNavbar title="Overview" :ui="{ right: 'gap-3' }">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>

        <template #right>
          <UTooltip text="Notifications" :shortcuts="['N']">
            <UButton color="neutral" variant="ghost" square @click="isNotificationsSlideoverOpen = true">
              <UChip color="primary" inset>
                <UIcon name="i-lucide-bell" class="size-5 shrink-0" />
              </UChip>
            </UButton>
          </UTooltip>
        </template>
      </UDashboardNavbar>
    </template>

    <template #body>
      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <UCard v-for="metric in metrics" :key="metric.label">
          <p class="text-sm text-toned">
            {{ metric.label }}
          </p>
          <p class="mt-2 text-3xl font-semibold text-highlighted">
            {{ metric.value }}
          </p>
          <p class="mt-2 text-sm text-primary">
            {{ metric.change }}
          </p>
        </UCard>
      </div>

      <div class="mt-6 grid gap-4 xl:grid-cols-[1.25fr_0.95fr]">
        <UCard>
          <template #header>
            <div>
              <p class="font-semibold text-highlighted">
                Why this layer exists
              </p>
              <p class="text-sm text-toned">
                Stop rebuilding the same shell for every product.
              </p>
            </div>
          </template>

          <div class="space-y-4">
            <div class="rounded-lg border border-default p-4">
              <p class="font-medium text-highlighted">
                Public and private UI share one design language.
              </p>
              <p class="mt-1 text-sm text-toned">
                Marketing pages and dashboard views feel related instead of stitched together.
              </p>
            </div>
            <div class="rounded-lg border border-default p-4">
              <p class="font-medium text-highlighted">
                Auth is already part of routing.
              </p>
              <p class="mt-1 text-sm text-toned">
                Guest and user-only pages are defined in the layer, not scattered across apps.
              </p>
            </div>
          </div>
        </UCard>

        <UCard>
          <template #header>
            <div>
              <p class="font-semibold text-highlighted">
                Recommended next edits
              </p>
              <p class="text-sm text-toned">
                Replace the demo content before you hook in real data.
              </p>
            </div>
          </template>

          <div class="space-y-3">
            <UBadge label="Add your brand tokens in app.config.ts" color="neutral" variant="soft" />
            <UBadge label="Swap auth adapter in server/auth.config.ts" color="neutral" variant="soft" />
            <UBadge label="Override pages from the consuming app" color="neutral" variant="soft" />
          </div>
        </UCard>
      </div>
    </template>
  </UDashboardPanel>
</template>

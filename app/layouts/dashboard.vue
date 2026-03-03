<script setup lang="ts">
import type { CommandPaletteGroup, CommandPaletteItem, NavigationMenuItem } from '@nuxt/ui'

const open = shallowRef(false)

const primaryLinks: NavigationMenuItem[] = [{
  label: 'Overview',
  icon: 'i-lucide-layout-dashboard',
  to: '/dashboard',
  exact: true,
  onSelect: () => {
    open.value = false
  }
}, {
  label: 'Analytics',
  icon: 'i-lucide-chart-column',
  to: '/dashboard/analytics',
  onSelect: () => {
    open.value = false
  }
}, {
  label: 'Customers',
  icon: 'i-lucide-users',
  to: '/dashboard/customers',
  onSelect: () => {
    open.value = false
  }
}, {
  label: 'Inbox',
  icon: 'i-lucide-inbox',
  to: '/dashboard/inbox',
  onSelect: () => {
    open.value = false
  }
}, {
  label: 'Settings',
  icon: 'i-lucide-settings',
  to: '/dashboard/settings',
  onSelect: () => {
    open.value = false
  }
}]

const secondaryLinks: NavigationMenuItem[] = [{
  label: 'Pricing',
  icon: 'i-lucide-credit-card',
  to: '/pricing'
}, {
  label: 'Public site',
  icon: 'i-lucide-globe',
  to: '/'
}]

const groups = computed<CommandPaletteGroup<CommandPaletteItem>[]>(() => [{
  id: 'workspace',
  label: 'Workspace',
  items: primaryLinks.map(link => ({
    label: link.label,
    icon: link.icon,
    to: link.to,
    onSelect: link.onSelect
  }))
}, {
  id: 'public',
  label: 'Public pages',
  items: secondaryLinks.map(link => ({
    label: link.label,
    icon: link.icon,
    to: link.to
  }))
}])
</script>

<template>
  <UDashboardGroup unit="rem">
    <UDashboardSidebar
      id="bolobase-dashboard"
      v-model:open="open"
      collapsible
      resizable
      class="bg-elevated/30"
    >
      <template #header="{ collapsed }">
        <DashboardTeamsMenu :collapsed="collapsed" />
      </template>

      <template #default="{ collapsed }">
        <UDashboardSearchButton
          :collapsed="collapsed"
          class="bg-transparent ring-default"
        />

        <UNavigationMenu
          :collapsed="collapsed"
          :items="primaryLinks"
          orientation="vertical"
          tooltip
        />

        <UNavigationMenu
          :collapsed="collapsed"
          :items="secondaryLinks"
          orientation="vertical"
          tooltip
          class="mt-auto"
        />
      </template>

      <template #footer="{ collapsed }">
        <DashboardUserMenu :collapsed="collapsed" />
      </template>
    </UDashboardSidebar>

    <UDashboardSearch :groups="groups" />

    <slot />

    <DashboardNotificationsSlideover />
  </UDashboardGroup>
</template>

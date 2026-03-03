<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

defineProps<{
  collapsed?: boolean
}>()

const workspaces = [{
  label: 'BoloBase',
  icon: 'i-lucide-layers-3'
}, {
  label: 'Growth',
  icon: 'i-lucide-trending-up'
}, {
  label: 'Ops',
  icon: 'i-lucide-briefcase'
}]

const selectedWorkspace = shallowRef(workspaces[0]!)

const items = computed<DropdownMenuItem[][]>(() => [
  workspaces.map(workspace => ({
    ...workspace,
    onSelect() {
      selectedWorkspace.value = workspace
    }
  })),
  [{
    label: 'Create workspace',
    icon: 'i-lucide-plus-circle'
  }]
])
</script>

<template>
  <UDropdownMenu
    :items="items"
    :content="{ align: 'center', collisionPadding: 12 }"
    :ui="{ content: collapsed ? 'w-44' : 'w-(--reka-dropdown-menu-trigger-width)' }"
  >
    <UButton
      :label="collapsed ? undefined : selectedWorkspace.label"
      :icon="selectedWorkspace.icon"
      :trailing-icon="collapsed ? undefined : 'i-lucide-chevrons-up-down'"
      color="neutral"
      variant="ghost"
      block
      :square="collapsed"
      class="data-[state=open]:bg-elevated"
      :ui="{ trailingIcon: 'text-dimmed' }"
    />
  </UDropdownMenu>
</template>

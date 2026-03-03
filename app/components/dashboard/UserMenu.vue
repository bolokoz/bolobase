<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

defineProps<{
  collapsed?: boolean
}>()

const colorMode = useColorMode()
const { user, signOut } = useUserSession()
const userName = computed(() => user.value?.name || 'Workspace owner')

const items = computed<DropdownMenuItem[][]>(() => [
  [{
    type: 'label',
      label: user.value?.name || 'Signed in user',
    icon: 'i-lucide-circle-user-round'
  }],
  [{
    label: 'Settings',
    icon: 'i-lucide-settings',
    to: '/dashboard/settings'
  }],
  [{
    label: 'Appearance',
    icon: 'i-lucide-sun-moon',
    children: [{
      label: 'Light',
      icon: 'i-lucide-sun',
      type: 'checkbox',
      checked: colorMode.preference === 'light',
      onSelect(event: Event) {
        event.preventDefault()
        colorMode.preference = 'light'
      }
    }, {
      label: 'Dark',
      icon: 'i-lucide-moon',
      type: 'checkbox',
      checked: colorMode.preference === 'dark',
      onSelect(event: Event) {
        event.preventDefault()
        colorMode.preference = 'dark'
      }
    }, {
      label: 'System',
      icon: 'i-lucide-monitor',
      type: 'checkbox',
      checked: colorMode.preference === 'system',
      onSelect(event: Event) {
        event.preventDefault()
        colorMode.preference = 'system'
      }
    }]
  }],
  [{
    label: 'Sign out',
    icon: 'i-lucide-log-out',
    async onSelect() {
      await signOut({ redirect: '/login' })
    }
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
      :label="collapsed ? undefined : userName"
      icon="i-lucide-circle-user-round"
      :trailing-icon="collapsed ? undefined : 'i-lucide-chevrons-up-down'"
      color="neutral"
      variant="ghost"
      block
      :square="collapsed"
      class="data-[state=open]:bg-elevated"
      :ui="{ trailingIcon: 'text-dimmed' }"
    >
      <template v-if="!collapsed" #description>
        Active session
      </template>
    </UButton>
  </UDropdownMenu>
</template>

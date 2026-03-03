export function useDashboard() {
  const route = useRoute()
  const isNotificationsSlideoverOpen = useState('dashboard-notifications-slideover-open', () => false)

  defineShortcuts({
    'g-d': () => navigateTo('/dashboard'),
    'g-a': () => navigateTo('/dashboard/analytics'),
    'g-c': () => navigateTo('/dashboard/customers'),
    'g-i': () => navigateTo('/dashboard/inbox'),
    'g-s': () => navigateTo('/dashboard/settings'),
    n: () => {
      isNotificationsSlideoverOpen.value = !isNotificationsSlideoverOpen.value
    }
  })

  watch(() => route.fullPath, () => {
    isNotificationsSlideoverOpen.value = false
  })

  return {
    isNotificationsSlideoverOpen
  }
}

<script setup lang="ts">
const route = useRoute()

const items = computed(() => [{
  label: 'Home',
  to: '/',
  active: route.path === '/'
}, {
  label: 'Pricing',
  to: '/pricing'
}])
</script>

<template>
  <UHeader>
    <template #left>
      <NuxtLink to="/">
        <AppLogo />
      </NuxtLink>
    </template>

    <UNavigationMenu
      :items="items"
      variant="link"
      class="hidden lg:flex"
    />

    <template #right>
      <UColorModeButton />

      <BetterAuthState>
        <template #default="{ loggedIn, signOut }">
          <div class="flex items-center gap-2">
            <UButton
              v-if="loggedIn"
              color="neutral"
              variant="ghost"
              to="/dashboard"
              class="hidden sm:inline-flex"
            >
              Dashboard
            </UButton>
            <UButton
              v-if="loggedIn"
              color="neutral"
              variant="outline"
              icon="i-lucide-log-out"
              @click="signOut({ redirect: '/login' })"
            >
              Sign out
            </UButton>
            <template v-else>
              <UButton
                color="neutral"
                variant="ghost"
                to="/login"
              >
                Sign in
              </UButton>
              <UButton
                trailing-icon="i-lucide-arrow-right"
                to="/signup"
              >
                Start free
              </UButton>
            </template>
          </div>
        </template>

        <template #placeholder>
          <USkeleton class="h-10 w-36" />
        </template>
      </BetterAuthState>
    </template>

    <template #body>
      <UNavigationMenu
        :items="items"
        orientation="vertical"
        class="-mx-2.5"
      />
      <USeparator class="my-6" />
      <UButton label="Sign in" color="neutral" variant="subtle" to="/login" block class="mb-3" />
      <UButton label="Start free" to="/signup" block />
    </template>
  </UHeader>
</template>

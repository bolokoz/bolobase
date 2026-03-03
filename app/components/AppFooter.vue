<script setup lang="ts">
const appConfig = useAppConfig()
</script>

<template>
  <UFooter>
    <template #left>
      <div class="space-y-1">
        <p class="text-sm font-medium text-highlighted">
          {{ appConfig.brand.companyName }}
        </p>
        <p class="text-sm text-muted">
          {{ appConfig.brand.tagline }}
        </p>
      </div>
    </template>

    <template #right>
      <div class="flex items-center gap-2">
        <UButton color="neutral" variant="ghost" to="/pricing">
          Pricing
        </UButton>
        <UButton color="neutral" variant="ghost" to="/login">
          Login
        </UButton>
      </div>
    </template>
  </UFooter>
</template>

<script setup lang="ts">
const appConfig = useAppConfig()
</script>

<template>
  <span class="inline-flex items-center gap-3 text-highlighted">
    <span class="relative flex size-9 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/20">
      <span class="absolute inset-1 rounded-xl border border-white/20" />
      <span class="text-sm font-bold">B</span>
    </span>
    <span class="text-base font-semibold tracking-tight">
      {{ appConfig.brand.companyName }}
    </span>
  </span>
</template>

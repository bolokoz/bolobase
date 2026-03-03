<script setup lang="ts">
const appConfig = useAppConfig()
</script>

<template>
  <div class="min-h-screen bg-default">
    <div class="grid min-h-screen lg:grid-cols-[1.15fr_0.85fr]">
      <section class="relative hidden overflow-hidden border-r border-default lg:flex">
        <div class="absolute inset-0 bg-gradient-to-br from-primary/20 via-bg to-bg" />
        <div class="absolute inset-x-12 top-12 h-56 rounded-full bg-primary/10 blur-3xl" />
        <div class="absolute bottom-12 left-12 size-56 rounded-full bg-primary/10 blur-3xl" />

        <div class="relative z-10 flex h-full flex-col justify-between p-12">
          <div class="space-y-6">
            <AppLogo />
            <UBadge label="Layer-first scaffold" color="primary" variant="subtle" />
            <div class="space-y-4">
              <h1 class="max-w-lg text-4xl font-semibold text-highlighted">
                {{ appConfig.brand.productName }}
              </h1>
              <p class="max-w-lg text-lg text-toned">
                {{ appConfig.brand.tagline }}
              </p>
            </div>
          </div>

          <UCard variant="subtle" class="max-w-lg border-primary/20">
            <p class="text-sm font-medium text-highlighted">
              Included out of the box
            </p>
            <div class="mt-4 grid gap-3 sm:grid-cols-2">
              <UBadge label="Nuxt UI SaaS shell" color="neutral" variant="soft" />
              <UBadge label="Nuxt UI dashboard shell" color="neutral" variant="soft" />
              <UBadge label="Guest route protection" color="neutral" variant="soft" />
              <UBadge label="User sessions" color="neutral" variant="soft" />
            </div>
          </UCard>
        </div>
      </section>

      <section class="flex min-h-screen items-center justify-center px-6 py-10">
        <div class="w-full max-w-md">
          <UButton
            to="/"
            color="neutral"
            variant="ghost"
            icon="i-lucide-arrow-left"
            class="mb-6"
          >
            Back to site
          </UButton>

          <UCard class="border-primary/15 shadow-2xl shadow-primary/5">
            <slot />
          </UCard>
        </div>
      </section>
    </div>
  </div>
</template>

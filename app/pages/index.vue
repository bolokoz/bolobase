<script setup lang="ts">
const appConfig = useAppConfig()

const features = [{
  title: 'Reusable public shell',
  description: 'Landing, pricing, and auth pages already aligned for Nuxt UI.'
}, {
  title: 'Protected dashboard shell',
  description: 'Sidebar navigation, search, notifications, and dashboard panels.'
}, {
  title: 'Better Auth wiring',
  description: 'Guest and user route protection plus login and signup flows.'
}]

const launchPlan = [{
  step: 'Use this folder as a Nuxt layer',
  detail: 'Extend it from your product app and override any page or component.'
}, {
  step: 'Tune auth',
  detail: 'Add providers or adapters in server auth config.'
}, {
  step: 'Replace demo content',
  detail: 'Swap cards and copy for your actual product story.'
}]

useSeoMeta({
  titleTemplate: '',
  title: appConfig.brand.productName,
  description: appConfig.brand.tagline
})
</script>

<template>
  <div>
    <UPageHero
      title="Ship your SaaS foundation as a layer, not another one-off app."
      description="BoloBase merges the Nuxt UI SaaS and dashboard patterns into a single extendable baseline."
      orientation="horizontal"
      :links="[
        { label: 'Start free', to: '/signup', trailingIcon: 'i-lucide-arrow-right' },
        { label: 'Open dashboard', to: '/dashboard', color: 'neutral', variant: 'subtle' }
      ]"
    >
      <template #headline>
        <UBadge label="Nuxt layer" color="primary" variant="subtle" />
      </template>

      <div class="grid gap-4 md:grid-cols-2">
        <UCard
          variant="subtle"
          class="border-primary/15"
        >
          <p class="text-sm text-toned">Public shell</p>
          <p class="mt-3 text-2xl font-semibold text-highlighted">Marketing pages</p>
          <p class="mt-2 text-sm text-muted">Landing, pricing, and auth entry points ready to extend.</p>
        </UCard>

        <UCard
          variant="subtle"
          class="border-primary/15"
        >
          <p class="text-sm text-toned">Private shell</p>
          <p class="mt-3 text-2xl font-semibold text-highlighted">Protected workspace</p>
          <p class="mt-2 text-sm text-muted">Dashboard routing, user sessions, and workspace navigation included.</p>
        </UCard>
      </div>
    </UPageHero>

    <UPageSection
      headline="What you get"
      title="A cleaner starting point than copying templates every time."
      description="The layer is intentionally lean so it stays reusable."
    >
      <UPageGrid>
        <UPageCard
          v-for="feature in features"
          :key="feature.title"
          :title="feature.title"
          :description="feature.description"
          spotlight
        />
      </UPageGrid>
    </UPageSection>

    <UPageSection
      headline="Launch path"
      title="Three steps from scaffold to product."
    >
      <div class="grid gap-4 lg:grid-cols-3">
        <UCard
          v-for="item in launchPlan"
          :key="item.step"
          class="border-default"
        >
          <p class="text-sm text-primary">
            {{ item.step }}
          </p>
          <p class="mt-3 text-sm text-toned">
            {{ item.detail }}
          </p>
        </UCard>
      </div>
    </UPageSection>

    <UPageCTA
      title="Use it locally today, publish it later."
      description="Start by extending this folder from another Nuxt app. When the API and branding settle, publish it as a package."
      variant="subtle"
      :links="[
        { label: 'See pricing page', to: '/pricing', color: 'neutral', variant: 'outline' },
        { label: 'Create account', to: '/signup' }
      ]"
    />
  </div>
</template>

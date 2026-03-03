<script setup lang="ts">
const plans = [{
  title: 'Starter',
  price: '$0',
  description: 'For local prototypes and internal tooling.',
  features: ['Public shell', 'Dashboard shell', 'Email auth']
}, {
  title: 'Growth',
  price: '$49',
  description: 'For teams turning the layer into a product baseline.',
  features: ['Everything in Starter', 'Team workspaces', 'Custom onboarding'],
  highlight: true
}, {
  title: 'Scale',
  price: '$199',
  description: 'For multi-tenant products with stricter workflows.',
  features: ['Role policies', 'Audit hooks', 'Private extensions']
}]

useSeoMeta({
  title: 'Pricing',
  description: 'Example pricing page for the BoloBase layer.'
})
</script>

<template>
  <div>
    <UPageHero
      title="Pricing that matches the layer-first mindset."
      description="These are demo plans. Replace them with your own offer, but the page structure is already here."
    />

    <UPageSection>
      <div class="grid gap-4 lg:grid-cols-3">
        <UCard
          v-for="plan in plans"
          :key="plan.title"
          :variant="plan.highlight ? 'subtle' : 'outline'"
          :class="plan.highlight ? 'border-primary/25 shadow-xl shadow-primary/5' : ''"
        >
          <div class="space-y-4">
            <div>
              <p class="text-sm text-primary">
                {{ plan.title }}
              </p>
              <p class="mt-2 text-4xl font-semibold text-highlighted">
                {{ plan.price }}
              </p>
              <p class="mt-2 text-sm text-toned">
                {{ plan.description }}
              </p>
            </div>

            <div class="space-y-2">
              <div
                v-for="feature in plan.features"
                :key="feature"
                class="flex items-center gap-2 text-sm text-muted"
              >
                <UIcon name="i-lucide-check" class="size-4 text-primary" />
                <span>{{ feature }}</span>
              </div>
            </div>

            <UButton
              block
              :variant="plan.highlight ? 'solid' : 'outline'"
              :color="plan.highlight ? 'primary' : 'neutral'"
              to="/signup"
            >
              Choose {{ plan.title }}
            </UButton>
          </div>
        </UCard>
      </div>
    </UPageSection>
  </div>
</template>

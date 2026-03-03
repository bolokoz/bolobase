<script setup lang="ts">
const colorMode = useColorMode()
const appConfig = useAppConfig()

const brand = computed(() => appConfig.brand)
const themeColor = computed(() => colorMode.value === 'dark' ? '#020617' : '#f8fafc')

useHead({
  htmlAttrs: {
    lang: 'en'
  },
  meta: [
    { charset: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { key: 'theme-color', name: 'theme-color', content: themeColor }
  ]
})

useSeoMeta({
  titleTemplate: title => title ? `${title} | ${brand.value.productName}` : brand.value.productName,
  description: brand.value.tagline,
  ogSiteName: brand.value.companyName,
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <UApp>
    <NuxtLoadingIndicator color="var(--ui-primary)" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

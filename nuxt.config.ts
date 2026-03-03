export default defineNuxtConfig({
  compatibilityDate: '2024-07-11',

  devtools: {
    enabled: true
  },

  modules: [
    '@nuxt/ui',
    '@vueuse/nuxt',
    '@onmax/nuxt-better-auth'
  ],

  css: ['~/assets/css/main.css'],

  routeRules: {
    '/dashboard': { auth: 'user' },
    '/dashboard/**': { auth: 'user' },
    '/login': { auth: 'guest' },
    '/signup': { auth: 'guest' }
  },

  auth: {
    redirects: {
      login: '/login',
      guest: '/dashboard'
    }
  },

  runtimeConfig: {
    betterAuthSecret: process.env.BETTER_AUTH_SECRET,
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000'
    }
  }
})

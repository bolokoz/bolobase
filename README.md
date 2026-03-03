# BoloBase

`bolobase` is a local Nuxt layer that combines a public SaaS shell, a protected dashboard shell, and Better Auth wiring.

## Use as a layer

Point another Nuxt app at this folder:

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  extends: ['../bolobase']
})
```

## Run standalone

```bash
pnpm install
pnpm dev
```

## Auth

This layer includes `@onmax/nuxt-better-auth` setup, guest/user route protection, and working login/signup screens built on `useUserSession()`.

Adjust providers, adapters, and session policy in `server/auth.config.ts` as you connect it to your target environment.

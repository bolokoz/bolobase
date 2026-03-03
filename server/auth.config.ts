import { defineServerAuth } from '#auth/server'

export default defineServerAuth(() => ({
  emailAndPassword: {
    enabled: true
  }
}))

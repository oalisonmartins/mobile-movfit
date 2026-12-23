export interface User {
  id: string
  name: string
  email: string
  hasCompletedOnboarding: boolean
  hasPassword: boolean
  profile: {
    language: string
    locale: string
    timezone: string
  }
}

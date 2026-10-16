export interface User {
  id: string
  name: string
  email: string
  hasCompletedOnboarding: boolean
  profile: {
    language: string
    locale: string
    timezone: string
  }
}

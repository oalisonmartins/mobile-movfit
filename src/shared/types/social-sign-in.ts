export type SocialProvider = "APPLE" | "GOOGLE"

export interface SocialCredential {
  provider: SocialProvider
  identityToken: string
  name?: string
}

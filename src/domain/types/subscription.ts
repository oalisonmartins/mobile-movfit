// TODO: não há assinatura/checkout no backend (dados mockados em api/mocks)
export type Billing = "monthly" | "annual"

export interface SubscriptionPlan {
  id: string
  name: string
  tagline: string
  price: Record<Billing, number>
  badge: string | null
  features: string[]
}

export interface Subscription {
  currentPlanId: string
  plans: SubscriptionPlan[]
}

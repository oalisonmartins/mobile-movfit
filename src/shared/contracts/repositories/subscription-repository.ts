import type { Subscription } from "@/shared/types/subscription"

export interface SubscriptionRepository {
  getSubscription(): Promise<Subscription>
}

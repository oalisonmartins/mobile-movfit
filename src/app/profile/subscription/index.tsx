import { useSubscriptionPlans } from "@/presentation/hooks/screens/profile"
import { SubscriptionScreen } from "@/presentation/screens/profile/subscription"

export default function SubscriptionContainer() {
  const subscriptionPlans = useSubscriptionPlans()
  return <SubscriptionScreen {...subscriptionPlans} />
}

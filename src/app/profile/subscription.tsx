import useSubscriptionPlans from "@/presentation/hooks/screens/use-subscription-plans"
import { SubscriptionScreen } from "@/presentation/screens/subscription"

const SubscriptionContainer = () => {
  const subscriptionPlans = useSubscriptionPlans()

  return <SubscriptionScreen {...subscriptionPlans} />
}

export default SubscriptionContainer

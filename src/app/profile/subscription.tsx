import useSubscriptionPlans from "@/hooks/screens/use-subscription-plans"
import { SubscriptionScreen } from "@/screens/subscription"

const SubscriptionContainer = () => {
  const subscriptionPlans = useSubscriptionPlans()

  return <SubscriptionScreen {...subscriptionPlans} />
}

export default SubscriptionContainer

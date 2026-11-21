import useSubscriptionPlans from "@/hooks/useSubscriptionPlans"
import { SubscriptionScreen } from "@/screens/subscription"

const SubscriptionContainer = () => {
  const subscriptionPlans = useSubscriptionPlans()

  return <SubscriptionScreen {...subscriptionPlans} />
}

export default SubscriptionContainer

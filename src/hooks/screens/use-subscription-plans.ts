import { router } from "expo-router"
import { useState } from "react"
import { SUBSCRIPTION_COPY } from "@/copies/screens/subscription"
import { useSubscription } from "@/hooks/queries/subscription/use-subscription"
import { toast } from "@/lib/toast"
import type { Billing } from "@/types/subscription"
import { formatCurrency } from "@/utils/numbers/format-currency"

const FREE_PLAN_ID = "free"
const RECOMMENDED_PLAN_ID = "pro"
const MONTHS_IN_YEAR = 12

const useSubscriptionPlans = () => {
  const subscription = useSubscription()
  const [billing, setBilling] = useState<Billing>("annual")
  const plans = subscription.data?.plans ?? []
  const currentPlanId = subscription.data?.currentPlanId
  const currentPlan = plans.find(plan => plan.id === currentPlanId)

  return {
    onBack: router.back,
    isLoading: subscription.isPending,
    errorMessage: subscription.isError ? subscription.error.message : null,
    onRetry: () => subscription.refetch(),
    description: currentPlan
      ? SUBSCRIPTION_COPY.describeCurrent(currentPlan.name)
      : null,
    billing: {
      options: SUBSCRIPTION_COPY.billing,
      value: billing,
      onChange: setBilling,
      accessibilityLabel: SUBSCRIPTION_COPY.billingLabel,
    },
    plans: plans
      .filter(plan => plan.id !== FREE_PLAN_ID)
      .map(plan => ({
        id: plan.id,
        name: plan.name,
        badge: plan.badge,
        price: formatCurrency(plan.price[billing]),
        charge:
          billing === "annual"
            ? SUBSCRIPTION_COPY.describeAnnualCharge(
                formatCurrency(plan.price.annual * MONTHS_IN_YEAR),
              )
            : SUBSCRIPTION_COPY.monthlyCharge,
        features: plan.features,
        isRecommended: plan.id === RECOMMENDED_PLAN_ID,
        isCurrent: plan.id === currentPlanId,
        // TODO: não há assinatura/checkout no backend
        onSubscribe: () => toast.info(SUBSCRIPTION_COPY.soon),
      })),
  }
}

export type SubscriptionPlansState = ReturnType<typeof useSubscriptionPlans>

export default useSubscriptionPlans

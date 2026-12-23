import { router } from "expo-router"
import { useState } from "react"
import { formatCurrency } from "@/application/helpers/numbers/format-currency"
import { useGetSubscription } from "@/application/hooks/data/subscription/use-get-subscription"
import { SUBSCRIPTION_COPY } from "@/presentation/copies/screens/subscription"
import type { Billing } from "@/shared/contracts/subscription"
import { toast } from "@/shared/lib/toast"

const FREE_PLAN_ID = "free"
const RECOMMENDED_PLAN_ID = "pro"
const MONTHS_IN_YEAR = 12

export function useSubscriptionPlans() {
  const subscription = useGetSubscription()
  const [billing, setBilling] = useState<Billing>("annual")
  const plans = subscription.data?.plans ?? []
  const currentPlanId = subscription.data?.currentPlanId
  const currentPlan = plans.find(plan => {
    return plan.id === currentPlanId
  })

  return {
    onBack: router.back,
    isLoading: subscription.isPending,
    errorMessage: subscription.isError ? subscription.error.message : null,
    onRetry: () => {
      return subscription.refetch()
    },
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
      .filter(plan => {
        return plan.id !== FREE_PLAN_ID
      })
      .map(plan => {
        return {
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
          onSubscribe: () => {
            return toast.info(SUBSCRIPTION_COPY.soon)
          },
        }
      }),
  }
}

export type UseSubscriptionPlansReturn = ReturnType<typeof useSubscriptionPlans>

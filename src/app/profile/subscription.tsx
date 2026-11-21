import { router } from "expo-router"
import { CreditCard } from "lucide-react-native"
import { useState } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { toast } from "sonner-native"
import { FAQ } from "@/api/mocks"
import { ErrorState, ScreenSkeleton } from "@/components/common/Feedback"
import { SegmentedTabs } from "@/components/common/Input"
import {
  BackHeader,
  ListRow,
  PageHeader,
  Screen,
} from "@/components/common/Layout"
import { Panel } from "@/components/common/Panel"
import { Text } from "@/components/common/Text"
import { FaqItem } from "@/components/screens/subscription/FaqItem"
import { PlanCard } from "@/components/screens/subscription/PlanCard"
import { useSubscription } from "@/hooks/queries/subscription/use-subscription"
import { type Billing } from "@/types/subscription"

const RECOMMENDED = "pro"

const BILLING = [
  { value: "monthly", label: "Mensal" },
  { value: "annual", label: "Anual" },
] as const

const soon = () => toast("Pagamentos chegam em breve ao Movfit.")

export const SubscriptionScreen = () => {
  const {
    theme: { colors, spacing },
  } = useUnistyles()
  const subscription = useSubscription()
  const [billing, setBilling] = useState<Billing>("annual")

  if (subscription.isPending) {
    return (
      <Screen header={<BackHeader title="Assinatura" onBack={router.back} />}>
        <ScreenSkeleton cards={3} />
      </Screen>
    )
  }
  if (subscription.isError) {
    return (
      <Screen header={<BackHeader title="Assinatura" onBack={router.back} />}>
        <ErrorState
          message={subscription.error.message}
          onRetry={() => subscription.refetch()}
        />
      </Screen>
    )
  }

  const { plans, currentPlanId } = subscription.data
  const currentPlan = plans.find(plan => plan.id === currentPlanId)
  const isPaidPlan = !!currentPlan && currentPlan.price.monthly > 0

  return (
    <Screen header={<BackHeader title="Assinatura" onBack={router.back} />}>
      <PageHeader title="Assinatura" />

      <View
        style={{ flexDirection: "row", alignItems: "center", gap: spacing[3] }}
      >
        <SegmentedTabs
          options={[...BILLING]}
          value={billing}
          onChange={setBilling}
        />
        <Text
          variant="captionStrong"
          color={colors.plan.discount}
          style={{ flexShrink: 1 }}
        >
          Até 33% off no anual
        </Text>
      </View>

      {plans.map(plan => (
        <PlanCard
          key={plan.id}
          plan={plan}
          billing={billing}
          current={plan.id === currentPlanId}
          recommended={plan.id === RECOMMENDED}
          onSubscribe={soon}
        />
      ))}

      <Text variant="caption" tone="muted" style={{ textAlign: "center" }}>
        Cancele quando quiser e mantenha o acesso até o fim do período pago.
      </Text>

      {isPaidPlan ? (
        <Panel.Root>
          <View>
            <ListRow
              isFirst
              icon={CreditCard}
              label="Gerenciar pagamento"
              onPress={soon}
            />
          </View>
        </Panel.Root>
      ) : null}

      <Panel.Root>
        <Panel.Header title="Perguntas frequentes" />

        {FAQ.map((item, i) => (
          <FaqItem
            key={item.question}
            question={item.question}
            answer={item.answer}
            first={i === 0}
          />
        ))}
      </Panel.Root>
    </Screen>
  )
}

export default SubscriptionScreen

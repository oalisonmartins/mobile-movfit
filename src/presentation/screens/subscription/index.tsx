import { StyleSheet, View } from "react-native"
import { spacing } from "@/constants/theme"
import { PlanCard } from "@/presentation/components/screens/subscription/plan-card"
import {
  ErrorState,
  ScreenSkeleton,
} from "@/presentation/components/shared/feedback"
import { BackHeader, Screen } from "@/presentation/components/shared/layout"
import { PillSwitch } from "@/presentation/components/shared/pill-switch"
import { Text } from "@/presentation/components/shared/text"
import { SUBSCRIPTION_COPY } from "@/presentation/copies/screens/subscription"
import type { SubscriptionPlansState } from "@/presentation/hooks/screens/use-subscription-plans"

type Props = SubscriptionPlansState

export const SubscriptionScreen = ({
  onBack,
  isLoading,
  errorMessage,
  onRetry,
  description,
  billing,
  plans,
}: Props) => {
  const renderContent = () => {
    if (isLoading) return <ScreenSkeleton cards={2} />
    if (errorMessage)
      return <ErrorState message={errorMessage} onRetry={onRetry} />

    return (
      <>
        <View style={styles.heading}>
          <Text variant="pageTitle">{SUBSCRIPTION_COPY.headline}</Text>
          {description ? (
            <Text variant="body" tone="secondary">
              {description}
            </Text>
          ) : null}
        </View>
        <PillSwitch {...billing} />
        {plans.map(({ id, ...plan }) => (
          <PlanCard key={id} {...plan} />
        ))}
        <Text variant="caption" tone="muted" style={styles.footer}>
          {SUBSCRIPTION_COPY.footer}
        </Text>
      </>
    )
  }

  return (
    <Screen
      hasDock={false}
      contentStyle={styles.content}
      header={
        <BackHeader
          title={SUBSCRIPTION_COPY.title}
          onBack={onBack}
          backLabel={SUBSCRIPTION_COPY.back}
        />
      }
    >
      {renderContent()}
    </Screen>
  )
}

const styles = StyleSheet.create({
  content: {
    paddingTop: spacing[1],
    gap: spacing[3.5],
  },
  heading: {
    gap: spacing[1],
  },
  footer: {
    textAlign: "center",
  },
})

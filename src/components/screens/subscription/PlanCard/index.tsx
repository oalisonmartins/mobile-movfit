import { Check, CircleCheck } from "lucide-react-native"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Button } from "@/components/common/Button"
import { Text } from "@/components/common/Text"
import { type Billing, type SubscriptionPlan } from "@/types/subscription"
import { formatCurrency } from "@/utils/numbers/format-currency"

const MONTHS_IN_YEAR = 12

type Props = {
  plan: SubscriptionPlan
  billing: Billing
  current: boolean
  recommended: boolean
  onSubscribe: () => void
}

export const PlanCard = ({
  plan,
  billing,
  current,
  recommended,
  onSubscribe,
}: Props) => {
  const {
    theme: { colors, radii, spacing, sizes, shadows },
  } = useUnistyles()
  const p = recommended
    ? colors.plan.recommended
    : current
      ? colors.plan.current
      : colors.plan.default
  const price = plan.price[billing]

  return (
    <View
      style={[
        {
          backgroundColor: p.background,
          borderRadius: radii["2xl"],
          borderWidth: current || recommended ? 1.5 : 1,
          borderColor: p.border,
          padding: sizes.panel.padding,
          gap: spacing[3],
        },
        recommended ? shadows.glow : shadows.card,
      ]}
    >
      <View style={{ gap: spacing[0.5] }}>
        {recommended ? (
          <Text variant="overline" color={p.eyebrow}>
            {plan.badge ?? "Recomendado"}
          </Text>
        ) : null}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: spacing[2],
          }}
        >
          <Text variant="sectionTitle" color={p.title}>
            {plan.name}
          </Text>
          {current ? (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: spacing[1],
              }}
            >
              <CircleCheck size={sizes.icon.sm} color={p.eyebrow} />
              <Text variant="captionStrong" color={p.eyebrow}>
                Plano atual
              </Text>
            </View>
          ) : null}
        </View>
      </View>
      <Text variant="sm" color={p.text}>
        {plan.tagline}
      </Text>
      <View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "baseline",
            gap: spacing[1],
          }}
        >
          <Text variant="price" color={p.title}>
            {price === 0 ? "Grátis" : formatCurrency(price)}
          </Text>
          {price > 0 ? (
            <Text variant="sm" color={p.text}>
              /mês
            </Text>
          ) : null}
        </View>
        {price > 0 && billing === "annual" ? (
          <Text variant="caption" color={p.text}>
            {formatCurrency(price * MONTHS_IN_YEAR)} cobrados por ano
          </Text>
        ) : null}
      </View>
      <View style={{ gap: spacing[2] }}>
        {plan.features.map(f => (
          <View key={f} style={{ flexDirection: "row", gap: spacing[2] }}>
            <Check size={sizes.icon.sm} color={p.check} strokeWidth={2.6} />
            <Text variant="sm" color={p.text} style={{ flex: 1 }}>
              {f}
            </Text>
          </View>
        ))}
      </View>
      {current ? null : recommended ? (
        <Button label={`Assinar ${plan.name}`} onPress={onSubscribe} />
      ) : (
        <Button
          label={`Assinar ${plan.name}`}
          variant="outline"
          onPress={onSubscribe}
        />
      )}
    </View>
  )
}

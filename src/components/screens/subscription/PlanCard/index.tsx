import { Check } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Button } from "@/components/common/Button"
import { Text } from "@/components/common/Text"
import { fonts, sizes, spacing } from "@/constants/theme"
import { SUBSCRIPTION_COPY } from "@/copies/screens/subscription"

const CARD_RADIUS = 24
const NAME_FONT_SIZE = 18
const PRICE_FONT_SIZE = 30
const PRICE_LETTER_SPACING = -0.8

type Props = {
  name: string
  badge: string | null
  price: string
  charge: string
  features: string[]
  isRecommended: boolean
  isCurrent: boolean
  onSubscribe: () => void
}

export const PlanCard = ({
  name,
  badge,
  price,
  charge,
  features,
  isRecommended,
  isCurrent,
  onSubscribe,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const tone = isRecommended ? colors.plan.recommended : colors.plan.default

  return (
    <View style={[styles.container, { backgroundColor: tone.background }]}>
      <View style={styles.header}>
        <Text style={[styles.name, { color: tone.title }]}>{name}</Text>
        {badge ? (
          <Text variant="captionStrong" color={tone.eyebrow}>
            {badge}
          </Text>
        ) : null}
      </View>
      <View style={styles.price}>
        <Text style={[styles.priceValue, { color: tone.title }]}>{price}</Text>
        <Text variant="body" color={tone.text}>
          {SUBSCRIPTION_COPY.perMonth}
        </Text>
      </View>
      <Text variant="caption" tone="muted">
        {charge}
      </Text>
      <View style={styles.features}>
        {features.map(feature => (
          <View key={feature} style={styles.feature}>
            <Check
              size={sizes.icon.sm}
              strokeWidth={2.6}
              color={colors.plan.default.check}
            />
            <Text variant="sm" color={tone.title} style={styles.featureText}>
              {feature}
            </Text>
          </View>
        ))}
      </View>
      <Button
        label={
          isCurrent
            ? SUBSCRIPTION_COPY.current
            : SUBSCRIPTION_COPY.describeSubscribe(name)
        }
        variant={isRecommended ? "primary" : "outline"}
        size="lg"
        disabled={isCurrent}
        fullWidth
        style={styles.cta}
        onPress={onSubscribe}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[1.5],
    padding: spacing[4] + spacing[0.5],
    borderRadius: CARD_RADIUS,
  },
  header: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: spacing[2],
  },
  name: {
    flex: 1,
    fontFamily: fonts.extrabold,
    fontSize: NAME_FONT_SIZE,
  },
  price: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: spacing[1],
  },
  priceValue: {
    fontFamily: fonts.extrabold,
    fontSize: PRICE_FONT_SIZE,
    letterSpacing: PRICE_LETTER_SPACING,
    fontVariant: ["tabular-nums"],
  },
  features: {
    gap: spacing[1.5],
    paddingTop: spacing[1],
  },
  feature: {
    flexDirection: "row",
    gap: spacing[2],
  },
  featureText: {
    flex: 1,
  },
  cta: {
    marginTop: spacing[2],
  },
})

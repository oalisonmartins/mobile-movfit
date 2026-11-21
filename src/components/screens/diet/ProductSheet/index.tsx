import { Minus, Plus } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { BottomSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import { Icon, type IconName } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { fonts, motion, radii, sizes, spacing } from "@/constants/theme"
import { PRODUCT_SHEET_COPY } from "@/copies/screens/add-food"

const TILE_SIZE = 52
const TILE_RADIUS = 16
const STEPPER_BUTTON_SIZE = 44
const AMOUNT_MIN_WIDTH = 72
const AMOUNT_FONT_SIZE = 20
const FACT_FONT_SIZE = 20
const FACT_DOT_SIZE = 7
const TITLE_FONT_SIZE = 18

type Fact = {
  key: string
  value: string
  label: string
  color: string
}

type SecondaryAction = {
  label: string
  onPress: () => void
}

type Props = {
  visible: boolean
  icon: IconName
  title: string
  subtitle: string
  amountLabel: string
  canDecrease: boolean
  canIncrease: boolean
  facts: Fact[]
  confirmLabel: string
  isLoading: boolean
  secondaryAction?: SecondaryAction
  onDecrease: () => void
  onIncrease: () => void
  onConfirm: () => void
  onClose: () => void
}

export const ProductSheet = ({
  visible,
  icon,
  title,
  subtitle,
  amountLabel,
  canDecrease,
  canIncrease,
  facts,
  confirmLabel,
  isLoading,
  secondaryAction,
  onDecrease,
  onIncrease,
  onConfirm,
  onClose,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { productSheet } = colors

  const renderStepperButton = (
    StepIcon: typeof Minus,
    accessibilityLabel: string,
    isEnabled: boolean,
    onPress: () => void,
  ) => (
    <Pressable
      onPress={onPress}
      disabled={!isEnabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: !isEnabled }}
      style={({ pressed }) => [
        styles.stepperButton,
        { borderColor: productSheet.stepperBorder },
        (pressed || !isEnabled) && styles.dimmed,
      ]}
    >
      <StepIcon size={sizes.icon.md} color={productSheet.stepperIcon} />
    </Pressable>
  )

  return (
    <BottomSheet visible={visible} onClose={onClose} showClose={false}>
      <View style={styles.header}>
        <View
          style={[
            styles.tile,
            { backgroundColor: productSheet.tile.background },
          ]}
        >
          <Icon
            name={icon}
            size={sizes.icon.xl}
            color={productSheet.tile.icon}
          />
        </View>
        <View style={styles.headerTexts}>
          <Text
            style={styles.title}
            accessibilityRole="header"
            numberOfLines={2}
          >
            {title}
          </Text>
          <Text variant="sm" tone="muted" numberOfLines={1}>
            {subtitle}
          </Text>
        </View>
      </View>

      <View
        style={[
          styles.portion,
          { backgroundColor: productSheet.portionBackground },
        ]}
      >
        <Text variant="bodyStrong" tone="secondary">
          {PRODUCT_SHEET_COPY.portion}
        </Text>
        <View style={styles.stepper}>
          {renderStepperButton(
            Minus,
            PRODUCT_SHEET_COPY.decrease,
            canDecrease,
            onDecrease,
          )}
          <Text style={styles.amount} accessibilityLiveRegion="polite">
            {amountLabel}
          </Text>
          {renderStepperButton(
            Plus,
            PRODUCT_SHEET_COPY.increase,
            canIncrease,
            onIncrease,
          )}
        </View>
      </View>

      <View style={styles.facts}>
        {facts.map(fact => (
          <View
            key={fact.key}
            accessible
            accessibilityLabel={`${fact.value} ${fact.label}`}
            style={styles.fact}
          >
            <Text style={styles.factValue}>{fact.value}</Text>
            <View style={styles.factLabel}>
              <View style={[styles.factDot, { backgroundColor: fact.color }]} />
              <Text variant="caption" tone="muted" numberOfLines={1}>
                {fact.label}
              </Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.actions}>
        <Button
          label={confirmLabel}
          size="lg"
          fullWidth
          loading={isLoading}
          onPress={onConfirm}
        />
        {secondaryAction ? (
          <Button
            label={secondaryAction.label}
            variant="ghost"
            fullWidth
            onPress={secondaryAction.onPress}
          />
        ) : null}
      </View>
    </BottomSheet>
  )
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3.5],
  },
  tile: {
    width: TILE_SIZE,
    height: TILE_SIZE,
    borderRadius: TILE_RADIUS,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTexts: {
    flex: 1,
    gap: spacing[0.5],
  },
  title: {
    fontFamily: fonts.extrabold,
    fontSize: TITLE_FONT_SIZE,
  },
  portion: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[3.5],
    borderRadius: radii["2xl"],
  },
  stepper: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2.5],
  },
  stepperButton: {
    width: STEPPER_BUTTON_SIZE,
    height: STEPPER_BUTTON_SIZE,
    borderRadius: radii.full,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  dimmed: {
    opacity: motion.pressedOpacity,
  },
  amount: {
    minWidth: AMOUNT_MIN_WIDTH,
    textAlign: "center",
    fontFamily: fonts.extrabold,
    fontSize: AMOUNT_FONT_SIZE,
    fontVariant: ["tabular-nums"],
  },
  facts: {
    flexDirection: "row",
    gap: spacing[2],
  },
  fact: {
    flex: 1,
    gap: spacing[0.5],
  },
  factValue: {
    fontFamily: fonts.extrabold,
    fontSize: FACT_FONT_SIZE,
    fontVariant: ["tabular-nums"],
  },
  factLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1],
  },
  factDot: {
    width: FACT_DOT_SIZE,
    height: FACT_DOT_SIZE,
    borderRadius: radii.full,
  },
  actions: {
    gap: spacing[2],
  },
})

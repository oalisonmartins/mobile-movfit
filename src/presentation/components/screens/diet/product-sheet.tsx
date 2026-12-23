import { Minus, Plus } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  AMOUNT_FONT_SIZE,
  AMOUNT_MIN_WIDTH,
  FACT_DOT_SIZE,
  FACT_FONT_SIZE,
  STEPPER_BUTTON_SIZE,
  TILE_RADIUS,
  TILE_SIZE,
  TITLE_FONT_SIZE,
} from "@/presentation/constants/diet/product-sheet"
import { PRODUCT_SHEET_COPY } from "@/presentation/copies/screens/add-food"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { Button } from "@/shared/components/button"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { fonts, motion, radii, sizes, spacing } from "@/shared/theme"
import type { IconName } from "@/shared/types/icon"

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

interface ProductSheetProps {
  isVisible: boolean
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

export function ProductSheet({
  isVisible,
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
}: ProductSheetProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { productSheet } = colors

  function renderStepperButton(
    StepIcon: typeof Minus,
    accessibilityLabel: string,
    isEnabled: boolean,
    onPress: () => void,
  ) {
    return (
      <Pressable
        onPress={onPress}
        disabled={!isEnabled}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityState={{ disabled: !isEnabled }}
        style={({ pressed }) => {
          return [
            styles.stepperButton,
            { borderColor: productSheet.stepperBorder },
            (pressed || !isEnabled) && styles.dimmed,
          ]
        }}
      >
        <StepIcon size={sizes.icon.md} color={productSheet.stepperIcon} />
      </Pressable>
    )
  }

  return (
    <BottomSheet isVisible={isVisible} onClose={onClose} hasCloseButton={false}>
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
        {facts.map(fact => {
          return (
            <View
              key={fact.key}
              accessible
              accessibilityLabel={`${fact.value} ${fact.label}`}
              style={styles.fact}
            >
              <Text style={styles.factValue}>{fact.value}</Text>

              <View style={styles.factLabel}>
                <View
                  style={[styles.factDot, { backgroundColor: fact.color }]}
                />

                <Text variant="caption" tone="muted" numberOfLines={1}>
                  {fact.label}
                </Text>
              </View>
            </View>
          )
        })}
      </View>

      <View style={styles.actions}>
        <Button
          label={confirmLabel}
          size="lg"
          isFullWidth
          isLoading={isLoading}
          onPress={onConfirm}
        />

        {!!secondaryAction && (
          <Button
            label={secondaryAction.label}
            variant="ghost"
            isFullWidth
            onPress={secondaryAction.onPress}
          />
        )}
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

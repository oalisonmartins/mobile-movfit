import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  STAT_FONT_SIZE,
  TILE_RADIUS,
  TILE_SIZE,
  TITLE_FONT_SIZE,
} from "@/constants/diet-detail/use-diet-sheet"
import { fonts, radii, sizes, spacing } from "@/constants/theme"
import { BottomSheet } from "@/presentation/components/shared/bottom-sheet"
import { Button } from "@/presentation/components/shared/button"
import { Icon } from "@/presentation/components/shared/icon"
import { Text } from "@/presentation/components/shared/text"
import { DIET_DETAIL_COPY } from "@/presentation/copies/screens/diet-detail"

const { confirm: COPY } = DIET_DETAIL_COPY

interface UseDietSheetProps {
  isVisible: boolean
  title: string
  description: string
  dietCalories: string
  targetCalories: string
  isActivating: boolean
  onUseAnyway: () => void
  onAdjust: () => void
  onClose: () => void
}

export const UseDietSheet = ({
  isVisible,
  title,
  description,
  dietCalories,
  targetCalories,
  isActivating,
  onUseAnyway,
  onAdjust,
  onClose,
}: UseDietSheetProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { dietDetail } = colors

  const renderStat = (label: string, value: string) => (
    <View
      accessible
      accessibilityLabel={`${label}: ${value} kcal`}
      style={[styles.stat, { backgroundColor: dietDetail.statBackground }]}
    >
      <Text variant="caption" tone="muted">
        {label}
      </Text>

      <Text style={styles.statValue}>{value}</Text>
    </View>
  )

  return (
    <BottomSheet isVisible={isVisible} onClose={onClose} hasCloseButton={false}>
      <View
        style={[
          styles.tile,
          { backgroundColor: dietDetail.confirmTile.background },
        ]}
      >
        <Icon
          name="alert"
          size={sizes.icon.xl}
          color={dietDetail.confirmTile.icon}
        />
      </View>

      <View style={styles.texts}>
        <Text style={styles.title} accessibilityRole="header">
          {title}
        </Text>

        <Text variant="body" tone="secondary">
          {description}
        </Text>
      </View>

      <View style={styles.stats}>
        {renderStat(COPY.thisDiet, dietCalories)}

        {renderStat(COPY.yourGoal, targetCalories)}
      </View>

      <View style={styles.actions}>
        <Button
          label={COPY.useAnyway}
          size="lg"
          isFullWidth
          isLoading={isActivating}
          onPress={onUseAnyway}
        />

        <Button
          label={COPY.adjust}
          variant="ghost"
          isFullWidth
          onPress={onAdjust}
        />

        <Button
          label={COPY.cancel}
          variant="quiet"
          isFullWidth
          onPress={onClose}
        />
      </View>
    </BottomSheet>
  )
}

const styles = StyleSheet.create({
  tile: {
    width: TILE_SIZE,
    height: TILE_SIZE,
    borderRadius: TILE_RADIUS,
    alignItems: "center",
    justifyContent: "center",
  },
  texts: {
    gap: spacing[1.5],
  },
  title: {
    fontFamily: fonts.extrabold,
    fontSize: TITLE_FONT_SIZE,
  },
  stats: {
    flexDirection: "row",
    gap: spacing[2],
  },
  stat: {
    flex: 1,
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[3.5],
    borderRadius: radii.xl,
  },
  statValue: {
    fontFamily: fonts.extrabold,
    fontSize: STAT_FONT_SIZE,
    fontVariant: ["tabular-nums"],
  },
  actions: {
    gap: spacing[1],
  },
})

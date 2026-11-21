import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { BottomSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { fonts, radii, sizes, spacing } from "@/constants/theme"
import { DIET_DETAIL_COPY } from "@/copies/screens/diet-detail"

const { confirm: COPY } = DIET_DETAIL_COPY
const TILE_SIZE = 52
const TILE_RADIUS = 18
const TITLE_FONT_SIZE = 22
const STAT_FONT_SIZE = 20

type Props = {
  visible: boolean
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
  visible,
  title,
  description,
  dietCalories,
  targetCalories,
  isActivating,
  onUseAnyway,
  onAdjust,
  onClose,
}: Props) => {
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
    <BottomSheet visible={visible} onClose={onClose} showClose={false}>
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
          fullWidth
          loading={isActivating}
          onPress={onUseAnyway}
        />
        <Button
          label={COPY.adjust}
          variant="ghost"
          fullWidth
          onPress={onAdjust}
        />
        <Button
          label={COPY.cancel}
          variant="quiet"
          fullWidth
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

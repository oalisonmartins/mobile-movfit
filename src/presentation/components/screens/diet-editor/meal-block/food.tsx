import { Lock, LockOpen, Sparkles, TriangleAlert, X } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  DETAIL_ICON_SIZE,
  KCAL_FONT_SIZE,
  ROW_MIN_HEIGHT,
} from "@/constants/diet-editor/meal-block"
import { fonts, sizes, spacing } from "@/constants/theme"
import { SortableList } from "@/presentation/components/shared/sortable-list"
import { Text } from "@/presentation/components/shared/text"
import { DIET_EDITOR_COPY } from "@/presentation/copies/screens/diet-editor"

interface FoodProps {
  name: string
  amountLabel: string
  kcalLabel: string
  isSortable: boolean
  isAmountAutomatic: boolean
  conflictLabel?: string
  onToggleLock?: () => void
  onRemove: () => void
}

export const Food = ({
  name,
  amountLabel,
  kcalLabel,
  isSortable,
  isAmountAutomatic,
  conflictLabel,
  onToggleLock,
  onRemove,
}: FoodProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { dietEditor } = colors
  const LockIcon = isAmountAutomatic ? LockOpen : Lock

  return (
    <View
      style={[
        styles.row,
        {
          borderTopColor: dietEditor.divider,
          backgroundColor: dietEditor.card,
        },
      ]}
    >
      {isSortable && (
        <SortableList.Handle
          accessibilityLabel={DIET_EDITOR_COPY.describeReorderFood(name)}
        />
      )}

      <View style={styles.texts}>
        <Text variant="body" style={styles.name} numberOfLines={1}>
          {name}
        </Text>

        <View
          style={styles.detail}
          accessibilityLabel={
            isAmountAutomatic
              ? `${DIET_EDITOR_COPY.automaticAmount}: ${amountLabel}`
              : amountLabel
          }
        >
          {isAmountAutomatic && (
            <Sparkles size={DETAIL_ICON_SIZE} color={dietEditor.dashedIcon} />
          )}

          <Text
            variant="caption"
            color={isAmountAutomatic ? dietEditor.onTarget : undefined}
            tone="muted"
            style={styles.detailText}
          >
            {amountLabel}
          </Text>
        </View>

        {!!conflictLabel && (
          <View style={styles.detail}>
            <TriangleAlert
              size={DETAIL_ICON_SIZE}
              color={colors.palette.warning}
            />

            <Text variant="caption" tone="warning" style={styles.detailText}>
              {conflictLabel}
            </Text>
          </View>
        )}
      </View>

      <Text style={styles.kcal}>{kcalLabel}</Text>

      {!!onToggleLock && (
        <Pressable
          onPress={onToggleLock}
          accessibilityRole="button"
          accessibilityLabel={
            isAmountAutomatic
              ? DIET_EDITOR_COPY.lockAmount(name)
              : DIET_EDITOR_COPY.unlockAmount(name)
          }
          hitSlop={spacing[2]}
          style={styles.iconButton}
        >
          <LockIcon size={sizes.icon.sm} color={dietEditor.removeIcon} />
        </Pressable>
      )}

      <Pressable
        onPress={onRemove}
        accessibilityRole="button"
        accessibilityLabel={DIET_EDITOR_COPY.describeRemoveFood(name)}
        hitSlop={spacing[2]}
        style={styles.iconButton}
      >
        <X size={sizes.icon.sm} color={dietEditor.removeIcon} />
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2.5],
    minHeight: ROW_MIN_HEIGHT,
    borderTopWidth: 1,
    paddingVertical: spacing[1],
  },
  texts: {
    flex: 1,
    gap: spacing[0.5],
  },
  name: {
    fontFamily: fonts.semibold,
  },
  detail: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1],
  },
  detailText: {
    flexShrink: 1,
  },
  kcal: {
    fontFamily: fonts.extrabold,
    fontSize: KCAL_FONT_SIZE,
    fontVariant: ["tabular-nums"],
  },
  iconButton: {
    width: sizes.iconBox.sm,
    height: sizes.iconBox.sm,
    alignItems: "center",
    justifyContent: "center",
  },
})

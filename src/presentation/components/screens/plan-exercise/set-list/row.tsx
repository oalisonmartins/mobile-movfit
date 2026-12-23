import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { SetTypeBadge } from "@/presentation/components/screens/workout/set-type-badge"
import { ROW_MIN_HEIGHT } from "@/presentation/constants/plan-exercise/set-list"
import { Icon } from "@/shared/components/icon"
import { SortableList } from "@/shared/components/sortable-list"
import { Text } from "@/shared/components/text"
import { fonts, motion, sizes, spacing } from "@/shared/theme"

interface RowProps {
  index: number
  typeId: string
  badgeLabel: string
  label: string
  detail: string | null
  accessibilityLabel: string
  reorderLabel: string
  isSortable: boolean
  onPress: () => void
}

export function Row({
  index,
  typeId,
  badgeLabel,
  label,
  detail,
  accessibilityLabel,
  reorderLabel,
  isSortable,
  onPress,
}: RowProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <SortableList.Item index={index}>
      <View
        style={[
          styles.row,
          index > 0 && {
            borderTopWidth: 1,
            borderTopColor: colors.surface.divider,
          },
        ]}
      >
        {isSortable ? (
          <SortableList.Handle accessibilityLabel={reorderLabel} />
        ) : (
          <View style={styles.handleSpace} />
        )}

        <SetTypeBadge typeId={typeId} label={badgeLabel} />

        <Pressable
          onPress={onPress}
          accessibilityRole="button"
          accessibilityLabel={accessibilityLabel}
          style={({ pressed }) => {
            return [styles.content, pressed && styles.pressed]
          }}
        >
          <Text variant="sm" style={styles.label} numberOfLines={1}>
            {label}

            {!!detail && (
              <Text variant="sm" tone="muted">
                {` · ${detail}`}
              </Text>
            )}
          </Text>

          <Icon
            name="chevronRight"
            size={sizes.icon.sm}
            color={colors.text.placeholder}
          />
        </Pressable>
      </View>
    </SortableList.Item>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing[2],
      minHeight: ROW_MIN_HEIGHT,
      backgroundColor: theme.colors.surface.card,
    },
    handleSpace: {
      width: spacing[2],
    },
    content: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      gap: spacing[2],
      alignSelf: "stretch",
      paddingLeft: spacing[1],
    },
    pressed: {
      opacity: motion.pressedOpacity,
    },
    label: {
      flex: 1,
      fontFamily: fonts.bold,
    },
  }
})

import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { SortableList } from "@/components/common/SortableList"
import { Text } from "@/components/common/Text"
import { SetTypeBadge } from "@/components/screens/workout/SetTypeBadge"
import { fonts, motion, sizes, spacing } from "@/constants/theme"

const ROW_MIN_HEIGHT = 50

type Props = {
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

export const Row = ({
  index,
  typeId,
  badgeLabel,
  label,
  detail,
  accessibilityLabel,
  reorderLabel,
  isSortable,
  onPress,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <SortableList.Item index={index}>
      <View
        style={[
          styles.row,
          { backgroundColor: colors.surface.card },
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
          style={({ pressed }) => [styles.content, pressed && styles.pressed]}
        >
          <Text variant="sm" style={styles.label} numberOfLines={1}>
            {label}
            {detail ? (
              <Text variant="sm" tone="muted">
                {` · ${detail}`}
              </Text>
            ) : null}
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

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2],
    minHeight: ROW_MIN_HEIGHT,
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
})

import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { SortableList } from "@/components/common/SortableList"
import { Text } from "@/components/common/Text"
import { motion, sizes, spacing } from "@/constants/theme"

const ROW_MIN_HEIGHT = 62

type Props = {
  index: number
  name: string
  meta: string
  reorderLabel: string
  isSortable: boolean
  onPress: () => void
}

export const Row = ({
  index,
  name,
  meta,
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
        ) : null}
        <Pressable
          onPress={onPress}
          accessibilityRole="button"
          accessibilityLabel={`${name}, ${meta}`}
          style={({ pressed }) => [styles.content, pressed && styles.pressed]}
        >
          <View style={styles.texts}>
            <Text variant="bodyStrong" numberOfLines={2}>
              {name}
            </Text>
            <Text variant="caption" tone="muted">
              {meta}
            </Text>
          </View>
          <Icon
            name="chevronRight"
            size={sizes.icon.md}
            color={colors.text.muted}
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
    gap: spacing[1.5],
    minHeight: ROW_MIN_HEIGHT,
  },
  content: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2.5],
    paddingVertical: spacing[2],
    paddingLeft: spacing[1],
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
  texts: {
    flex: 1,
  },
})

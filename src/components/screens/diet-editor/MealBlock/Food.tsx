import { X } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { SortableList } from "@/components/common/SortableList"
import { Text } from "@/components/common/Text"
import { fonts, sizes, spacing } from "@/constants/theme"
import { DIET_EDITOR_COPY } from "@/copies/screens/diet-editor"

const ROW_MIN_HEIGHT = 44
const KCAL_FONT_SIZE = 13

type Props = {
  name: string
  amountLabel: string
  kcalLabel: string
  isSortable: boolean
  onRemove: () => void
}

export const Food = ({
  name,
  amountLabel,
  kcalLabel,
  isSortable,
  onRemove,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { dietEditor } = colors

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
      {isSortable ? (
        <SortableList.Handle
          accessibilityLabel={DIET_EDITOR_COPY.describeReorderFood(name)}
        />
      ) : null}
      <View style={styles.texts}>
        <Text variant="body" style={styles.name} numberOfLines={1}>
          {name}
        </Text>
        <Text variant="caption" tone="muted">
          {amountLabel}
        </Text>
      </View>
      <Text style={styles.kcal}>{kcalLabel}</Text>
      <Pressable
        onPress={onRemove}
        accessibilityRole="button"
        accessibilityLabel={DIET_EDITOR_COPY.describeRemoveFood(name)}
        hitSlop={spacing[2]}
        style={styles.remove}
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
  },
  name: {
    fontFamily: fonts.semibold,
  },
  kcal: {
    fontFamily: fonts.extrabold,
    fontSize: KCAL_FONT_SIZE,
    fontVariant: ["tabular-nums"],
  },
  remove: {
    width: sizes.iconBox.sm,
    height: sizes.iconBox.sm,
    alignItems: "center",
    justifyContent: "center",
  },
})

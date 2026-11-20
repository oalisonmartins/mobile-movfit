import { ChevronDown, Minus } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { getSetTypeColor } from "@/utils/workouts/sessions/get-set-type-color"
import { styles } from "./styles"

type Props = {
  typeId: string
  label: string
  typeLabel: string
  canRemove: boolean
  onEditType?: () => void
  onRemove: () => void
}

export const SetRow = ({
  typeId,
  label,
  typeLabel,
  canRemove,
  onEditType,
  onRemove,
}: Props) => {
  const {
    theme: { colors, radii, spacing, sizes },
  } = useUnistyles()

  return (
    <View style={[styles.row, { gap: spacing[2] }]}>
      <Pressable
        onPress={onEditType}
        disabled={!onEditType}
        accessibilityRole={onEditType ? "button" : "text"}
        accessibilityLabel={
          onEditType
            ? `Série ${label}, tipo ${typeLabel}. Alterar tipo`
            : `Série ${label}`
        }
        style={({ pressed }) => [
          styles.row,
          styles.flex,
          {
            gap: spacing[2],
            minHeight: sizes.minTouch,
            paddingHorizontal: spacing[2],
            borderRadius: radii.control,
            backgroundColor:
              pressed && onEditType
                ? colors.panel.link.pressed
                : colors.input.backgroundSubtle,
          },
        ]}
      >
        <Text
          variant="bodyStrong"
          color={getSetTypeColor(colors, typeId)}
          style={styles.code}
        >
          {label}
        </Text>
        <Text variant="body" numberOfLines={1} style={styles.flex}>
          {typeLabel}
        </Text>
        {onEditType ? (
          <ChevronDown size={sizes.icon.sm} color={colors.text.muted} />
        ) : null}
      </Pressable>

      {canRemove ? (
        <Pressable
          onPress={onRemove}
          accessibilityRole="button"
          accessibilityLabel={`Remover série ${label}`}
          hitSlop={spacing[1.5]}
          style={({ pressed }) => [
            styles.action,
            {
              borderRadius: radii.full,
              backgroundColor: pressed
                ? colors.panel.link.pressed
                : "transparent",
            },
          ]}
        >
          <Minus size={sizes.icon.sm} color={colors.text.muted} />
        </Pressable>
      ) : (
        <View style={styles.action} />
      )}
    </View>
  )
}

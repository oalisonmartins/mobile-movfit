import { ChevronRight } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"

const LETTER_WIDTH = 28

type Props = {
  letter: string
  name: string
  description: string
  status?: "done" | "today"
  isFirst?: boolean
  onPress: () => void
}

export const TrainingDayRow = ({
  letter,
  name,
  description,
  status,
  isFirst = false,
  onPress,
}: Props) => {
  const {
    theme: { colors, sizes, spacing, motion },
  } = useUnistyles()
  const statusLabel =
    status === "done" ? "✓ Feito" : status === "today" ? "Hoje" : null

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Treino ${letter}, ${name}. ${description}${statusLabel ? `. ${status === "done" ? "Feito" : "Hoje"}` : ""}`}
      style={({ pressed }) => [
        styles.container,
        {
          gap: spacing[3],
          minHeight: sizes.minTouch + spacing[4],
          paddingVertical: spacing[2.5],
          borderTopWidth: isFirst ? 0 : 1,
          borderTopColor: colors.surface.divider,
          opacity: pressed ? motion.pressedOpacity : 1,
        },
      ]}
    >
      <Text variant="pageTitle" tone="brand" style={styles.letter}>
        {letter}
      </Text>
      <View style={styles.texts}>
        <Text variant="bodyStrong">{name}</Text>
        <Text variant="caption" tone="muted" numberOfLines={2}>
          {description}
        </Text>
      </View>
      {statusLabel ? (
        <Text
          variant="captionStrong"
          color={
            status === "done"
              ? colors.palette.successInk
              : colors.palette.brandText
          }
        >
          {statusLabel}
        </Text>
      ) : null}
      <ChevronRight size={sizes.icon.sm} color={colors.text.muted} />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  letter: {
    width: LETTER_WIDTH,
  },
  texts: {
    flex: 1,
  },
})

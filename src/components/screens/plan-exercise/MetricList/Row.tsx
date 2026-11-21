import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { spacing } from "@/constants/theme"

const ROW_MIN_HEIGHT = 64

type Props = {
  label: string
  hint: string
  error?: string
  isFirst?: boolean
  children: ReactNode
}

export const Row = ({
  label,
  hint,
  error,
  isFirst = false,
  children,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View
      style={[
        styles.row,
        !isFirst && {
          borderTopWidth: 1,
          borderTopColor: colors.surface.divider,
        },
      ]}
    >
      <View style={styles.texts}>
        <Text variant="bodyStrong">{label}</Text>
        <Text variant="caption" tone={error ? "danger" : "muted"}>
          {error ?? hint}
        </Text>
      </View>
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    minHeight: ROW_MIN_HEIGHT,
    paddingVertical: spacing[2],
  },
  texts: {
    flex: 1,
  },
})

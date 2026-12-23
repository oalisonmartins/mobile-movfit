import type { LucideIcon } from "lucide-react-native"
import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { IconTile } from "@/shared/components/settings/icon-tile"
import { radii, type ToneName } from "@/shared/theme"

interface RootProps {
  children: ReactNode
  icon: LucideIcon
  tone?: ToneName
}

export function Root({ children, icon, tone = "brand" }: RootProps) {
  const {
    theme: { spacing },
  } = useUnistyles()

  return (
    <View
      accessible
      style={[
        styles.container,
        {
          gap: spacing[3],
          padding: spacing[3.5],
          borderWidth: 1,
          borderStyle: "dashed",
        },
      ]}
    >
      <IconTile icon={icon} tone={tone} />

      <View style={[styles.content, { gap: spacing[1] }]}>{children}</View>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flexDirection: "row",
      alignItems: "flex-start",
      borderColor: theme.colors.emptyState.inline.border,
      borderRadius: radii.field,
    },
    content: {
      flex: 1,
    },
  }
})

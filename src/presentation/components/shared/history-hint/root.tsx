import type { LucideIcon } from "lucide-react-native"
import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { radii, type ToneName } from "@/constants/theme"
import { IconTile } from "@/presentation/components/shared/settings/icon-tile"

interface RootProps {
  children: ReactNode
  icon: LucideIcon
  tone?: ToneName
}

export const Root = ({ children, icon, tone = "brand" }: RootProps) => {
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

const styles = StyleSheet.create(theme => ({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
    borderColor: theme.colors.emptyState.inline.border,
    borderRadius: radii.field,
  },
  content: {
    flex: 1,
  },
}))

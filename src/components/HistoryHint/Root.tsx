import type { LucideIcon } from "lucide-react-native"
import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import type { ToneName } from "@/constants/theme"
import { useTheme } from "@/contexts/theme"
import { IconTile } from "../Settings/IconTile"

interface RootProps {
  icon: LucideIcon
  tone?: ToneName
  children: ReactNode
}

export const Root = ({ icon, tone = "brand", children }: RootProps) => {
  const { colors, radii, spacing } = useTheme()

  return (
    <View
      accessible
      style={[
        styles.container,
        {
          gap: spacing[3],
          padding: spacing[3.5],
          borderRadius: radii.field,
          borderWidth: 1,
          borderStyle: "dashed",
          borderColor: colors.emptyState.inline.border,
        },
      ]}
    >
      <IconTile icon={icon} tone={tone} />
      <View style={[styles.content, { gap: spacing[1] }]}>{children}</View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  content: {
    flex: 1,
  },
})

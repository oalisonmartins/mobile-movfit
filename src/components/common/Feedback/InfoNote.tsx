import {
  CircleCheck,
  Info,
  type LucideIcon,
  TriangleAlert,
} from "lucide-react-native"
import { type ReactNode } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"

type Props = {
  tone?: "info" | "warning" | "success"
  children: ReactNode
  icon?: LucideIcon
}

export const InfoNote = ({ tone = "info", children, icon }: Props) => {
  const {
    theme: { colors, spacing, radii, sizes },
  } = useUnistyles()
  const t = colors.infoNote[tone]
  const Icon =
    icon ??
    (tone === "warning"
      ? TriangleAlert
      : tone === "success"
        ? CircleCheck
        : Info)
  return (
    <View
      style={{
        flexDirection: "row",
        gap: spacing[2.5],
        padding: spacing[3.5],
        borderRadius: radii.field,
        backgroundColor: t.background,
      }}
    >
      <Icon size={sizes.icon.sm} color={t.icon} />
      <Text variant="sm" color={t.text} style={{ flex: 1 }}>
        {children}
      </Text>
    </View>
  )
}

import { ChevronLeft, type LucideIcon } from "lucide-react-native"
import { type ReactNode } from "react"
import { View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { IconButton } from "@/presentation/components/shared/button"
import { Text } from "@/presentation/components/shared/text"

interface BackHeaderProps {
  title: string
  subtitle?: ReactNode
  right?: ReactNode
  backIcon?: LucideIcon
  backLabel?: string
  onBack: () => void
}

export const BackHeader = ({
  title,
  subtitle,
  right,
  backIcon = ChevronLeft,
  backLabel = "Voltar",
  onBack,
}: BackHeaderProps) => {
  const {
    theme: { colors, spacing },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: spacing[2],
        paddingHorizontal: spacing[3],
        paddingTop: insets.top + spacing[1.5],
        paddingBottom: spacing[1.5],
        backgroundColor: colors.surface.glass,
        borderBottomWidth: 1,
        borderBottomColor: colors.surface.border,
      }}
    >
      <IconButton
        icon={backIcon}
        onPress={onBack}
        accessibilityLabel={backLabel}
        iconColor={colors.header.backButton.icon}
      />

      <View style={{ flex: 1 }}>
        <Text variant="panelTitle" numberOfLines={1} accessibilityRole="header">
          {title}
        </Text>

        {subtitle}
      </View>

      {right}
    </View>
  )
}

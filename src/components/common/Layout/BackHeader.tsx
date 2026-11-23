import { ChevronLeft, type LucideIcon } from "lucide-react-native"
import { type ReactNode } from "react"
import { View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { IconButton } from "@/components/common/Button"
import { Text } from "@/components/common/Text"

type Props = {
  title: string
  subtitle?: ReactNode
  onBack: () => void
  right?: ReactNode
  backIcon?: LucideIcon
  backLabel?: string
}

export const BackHeader = ({
  title,
  subtitle,
  onBack,
  right,
  backIcon = ChevronLeft,
  backLabel = "Voltar",
}: Props) => {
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

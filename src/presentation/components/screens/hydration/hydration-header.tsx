import { ChevronLeft, SlidersHorizontal } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { HYDRATION_COPY } from "@/presentation/copies/screens/hydration"
import { IconButton } from "@/shared/components/button"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { sizes, spacing } from "@/shared/theme"

interface HydrationHeaderProps {
  onBack: () => void
  onOpenSettings: () => void
}

export function HydrationHeader({
  onBack,
  onOpenSettings,
}: HydrationHeaderProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View style={styles.container}>
      <IconButton
        icon={ChevronLeft}
        tone="ghost"
        iconSize={sizes.icon.xl}
        iconColor={colors.text.primary}
        accessibilityLabel={HYDRATION_COPY.back}
        onPress={onBack}
      />

      <View style={styles.title}>
        <Icon
          name="droplet"
          size={sizes.icon.md}
          color={colors.area.hydration.accent}
        />

        <Text variant="panelTitle" accessibilityRole="header">
          {HYDRATION_COPY.title}
        </Text>
      </View>

      <IconButton
        icon={SlidersHorizontal}
        tone="ghost"
        iconSize={sizes.icon.lg}
        iconColor={colors.text.secondary}
        accessibilityLabel={HYDRATION_COPY.settings}
        onPress={onOpenSettings}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2],
  },
  title: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1.5],
  },
})

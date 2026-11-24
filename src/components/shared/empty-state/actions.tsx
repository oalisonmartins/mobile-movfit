import type { LucideIcon } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { Button } from "@/components/shared/button"
import { spacing } from "@/constants/theme"

interface ActionsProps {
  primaryLabel: string
  primaryIcon?: LucideIcon
  secondaryLabel?: string
  onPrimaryPress: () => void
  onSecondaryPress?: () => void
}

export const Actions = ({
  primaryLabel,
  primaryIcon,
  secondaryLabel,
  onPrimaryPress,
  onSecondaryPress,
}: ActionsProps) => {
  return (
    <View style={styles.container}>
      <Button
        label={primaryLabel}
        icon={primaryIcon}
        size="lg"
        onPress={onPrimaryPress}
        isFullWidth
      />

      {!!(secondaryLabel && onSecondaryPress) && (
        <Button
          label={secondaryLabel}
          variant="quiet"
          onPress={onSecondaryPress}
          isFullWidth
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignSelf: "stretch",
    gap: spacing[1],
  },
})

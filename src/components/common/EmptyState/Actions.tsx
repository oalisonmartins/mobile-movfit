import type { LucideIcon } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { Button } from "@/components/common/Button"
import { spacing } from "@/constants/theme"

type Props = {
  primaryLabel: string
  onPrimaryPress: () => void
  primaryIcon?: LucideIcon
  secondaryLabel?: string
  onSecondaryPress?: () => void
}

export const Actions = ({
  primaryLabel,
  onPrimaryPress,
  primaryIcon,
  secondaryLabel,
  onSecondaryPress,
}: Props) => {
  return (
    <View style={styles.container}>
      <Button
        label={primaryLabel}
        icon={primaryIcon}
        size="lg"
        onPress={onPrimaryPress}
        fullWidth
      />
      {secondaryLabel && onSecondaryPress ? (
        <Button
          label={secondaryLabel}
          variant="quiet"
          onPress={onSecondaryPress}
          fullWidth
        />
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignSelf: "stretch",
    gap: spacing[1],
  },
})

import { Pressable, View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { Text } from "@/shared/components/text"
import { spacing } from "@/shared/theme"
import { Switch } from "./switch"

interface SwitchRowProps {
  label: string
  description?: string
  isEnabled: boolean
  isFirst?: boolean
  onValueChange: (value: boolean) => void
}

export function SwitchRow({
  label,
  description,
  isEnabled,
  isFirst,
  onValueChange,
}: SwitchRowProps) {
  return (
    <Pressable
      onPress={() => {
        onValueChange(!isEnabled)
      }}
      style={[styles.container, { borderTopWidth: isFirst ? 0 : 1 }]}
    >
      <View style={styles.text}>
        <Text variant="bodyStrong">{label}</Text>

        {!!description && (
          <Text variant="caption" tone="muted">
            {description}
          </Text>
        )}
      </View>

      <Switch
        isEnabled={isEnabled}
        onValueChange={onValueChange}
        accessibilityLabel={label}
      />
    </Pressable>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing[3],
      minHeight: 62,
      borderTopColor: theme.colors.surface.divider,
    },
    text: {
      flex: 1,
    },
  }
})

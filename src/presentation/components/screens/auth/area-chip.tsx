import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { AreaChipData } from "@/presentation/types/area-chip"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"

interface AreaChipProps {
  chip: AreaChipData
}

export function AreaChip({ chip }: AreaChipProps) {
  const {
    theme: { sizes, colors },
  } = useUnistyles()

  return (
    <View style={styles.container}>
      <Icon
        name={chip.icon}
        size={sizes.icon.sm}
        color={colors.area[chip.area].accent}
      />

      <Text variant="label" tone="secondary">
        {chip.label}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing[1.5],
    },
  }
})

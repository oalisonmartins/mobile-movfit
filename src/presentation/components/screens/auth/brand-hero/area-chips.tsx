import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { type AreaName, sizes, spacing } from "@/constants/theme"
import { Icon, type IconName } from "@/presentation/components/shared/icon"
import { Text } from "@/presentation/components/shared/text"

interface AreaChip {
  area: AreaName
  icon: IconName
  label: string
}

interface AreaChipsProps {
  areas: readonly AreaChip[]
}

export const AreaChips = ({ areas }: AreaChipsProps) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View style={styles.row}>
      {areas.map(chip => (
        <View key={chip.area} style={styles.chip}>
          <Icon
            name={chip.icon}
            size={sizes.icon.sm}
            color={colors.area[chip.area].accent}
          />

          <Text variant="label" tone="secondary">
            {chip.label}
          </Text>
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: spacing[3.5],
    paddingTop: spacing[1.5],
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1.5],
  },
})

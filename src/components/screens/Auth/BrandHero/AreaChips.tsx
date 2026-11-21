import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon, type IconName } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { type AreaName, sizes, spacing } from "@/constants/theme"

interface AreaChip {
  area: AreaName
  icon: IconName
  label: string
}

type Props = {
  areas: readonly AreaChip[]
}

export const AreaChips = ({ areas }: Props) => {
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

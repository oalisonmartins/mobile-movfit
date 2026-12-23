import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { AreaChipData } from "@/presentation/types/area-chip"
import { AreaChip } from "./area-chip"

interface AreaChipsProps {
  chips: AreaChipData[]
}

export function AreaChips({ chips }: AreaChipsProps) {
  return (
    <View style={styles.row}>
      {chips.map(chip => {
        return <AreaChip key={chip.icon} chip={chip} />
      })}
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    row: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "center",
      gap: theme.spacing[3.5],
      paddingTop: theme.spacing[1.5],
    },
  }
})

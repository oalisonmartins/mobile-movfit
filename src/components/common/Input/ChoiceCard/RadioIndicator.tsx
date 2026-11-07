import { View } from "react-native"
import { useTheme } from "@/contexts/theme"
import { styles } from "./styles"

type Props = {
  selected: boolean
}

export const RadioIndicator = ({ selected }: Props) => {
  const {
    colors: { choice },
  } = useTheme()

  return (
    <View style={[styles.radio, { borderColor: selected ? choice.selectedBorder : choice.border }]}>
      {selected ? <View style={[styles.radioDot, { backgroundColor: choice.radioDot }]} /> : null}
    </View>
  )
}

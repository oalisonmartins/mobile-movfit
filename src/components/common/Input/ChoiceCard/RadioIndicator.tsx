import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { styles } from "./styles"

type Props = {
  selected: boolean
}

export const RadioIndicator = ({ selected }: Props) => {
  const {
    theme: {
      colors: { choice },
    },
  } = useUnistyles()

  return (
    <View
      style={[
        styles.radio,
        { borderColor: selected ? choice.selectedBorder : choice.border },
      ]}
    >
      {selected ? (
        <View style={[styles.radioDot, { backgroundColor: choice.radioDot }]} />
      ) : null}
    </View>
  )
}

import { View } from "react-native"

import { BrandMark } from "./BrandMark"

const LOGO_HEIGHT = 24

export function Logo() {
  return (
    <View style={{ alignSelf: "flex-start" }} accessible accessibilityRole="image" accessibilityLabel="Movfit">
      <BrandMark variant="horizontal" height={LOGO_HEIGHT} />
    </View>
  )
}

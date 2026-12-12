import { useState } from "react"
import { LayoutChangeEvent } from "react-native"

export const useWidth = () => {
  const [width, setWidth] = useState(0)

  const onLayout = (event: LayoutChangeEvent) => {
    return setWidth(event.nativeEvent.layout.width)
  }

  return {
    width,
    onLayout,
  }
}

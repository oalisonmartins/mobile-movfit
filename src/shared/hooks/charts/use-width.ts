import { useState } from "react"
import { LayoutChangeEvent } from "react-native"

export function useWidth() {
  const [width, setWidth] = useState(0)

  function onLayout(event: LayoutChangeEvent) {
    setWidth(event.nativeEvent.layout.width)
  }

  return {
    width,
    onLayout,
  }
}

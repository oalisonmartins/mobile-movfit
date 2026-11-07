import { ActivityIndicator } from "react-native"
import { useButton } from "./context"

export const Spinner = () => {
  const { contentColor } = useButton()

  return <ActivityIndicator color={contentColor} size="small" />
}

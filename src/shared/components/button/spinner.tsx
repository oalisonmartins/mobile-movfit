import { ActivityIndicator } from "react-native"
import { useButton } from "@/shared/hooks/components/use-button"

export function Spinner() {
  const { contentColor } = useButton()

  return <ActivityIndicator color={contentColor} size="small" />
}

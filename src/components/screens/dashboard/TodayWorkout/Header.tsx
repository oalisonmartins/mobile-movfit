import { router } from "expo-router"
import { Panel } from "@/components/common/Panel"

export const Header = () => {
  return (
    <Panel.Header
      title="Treino de hoje"
      action={
        <Panel.Link
          accessibilityLabel="Ver plano de treino"
          onPress={() => router.navigate("/workout")}
        />
      }
    />
  )
}

import { type Href, router } from "expo-router"
import { History, Pause, SlidersHorizontal } from "lucide-react-native"
import { View } from "react-native"
import { BottomSheet } from "@/components/common/BottomSheet"
import { Settings } from "@/components/common/Settings"

type Props = {
  visible: boolean
  dietName: string
  onClose: () => void
  onDeactivate: () => void
  onDismiss?: () => void
}

export const DietActionsSheet = ({
  visible,
  dietName,
  onClose,
  onDeactivate,
  onDismiss,
}: Props) => {
  const navigate = (href: Href) => {
    onClose()
    router.navigate(href)
  }

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      onDismiss={onDismiss}
      title="Dieta"
      description={dietName}
    >
      <View>
        <Settings.Row
          isFirst
          icon={History}
          tone="brand"
          label="Minhas dietas"
          description="Ver as anteriores ou voltar a usar uma"
          onPress={() => navigate("/diet/history")}
        />
        <Settings.Row
          icon={SlidersHorizontal}
          tone="brand"
          label="Ajustar preferências da dieta"
          description="Objetivo, refeições e restrições"
          onPress={() => navigate("/profile/preferences")}
        />
        <Settings.Row
          icon={Pause}
          isDestructive
          label="Desativar dieta"
          description="Para de contar metas até você reativar"
          onPress={onDeactivate}
        />
      </View>
    </BottomSheet>
  )
}

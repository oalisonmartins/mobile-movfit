import { type Href, router } from "expo-router"
import {
  ClipboardList,
  History,
  Plus,
  SlidersHorizontal,
} from "lucide-react-native"
import { View } from "react-native"
import { BottomSheet } from "@/components/common/BottomSheet"
import { Settings } from "@/components/common/Settings"

type Props = {
  visible: boolean
  planName: string
  onClose: () => void
}

export const PlanActionsSheet = ({ visible, planName, onClose }: Props) => {
  const navigate = (href: Href) => {
    onClose()
    router.navigate(href)
  }

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title="Plano de treino"
      description={planName}
    >
      <View>
        <Settings.Row
          isFirst
          icon={ClipboardList}
          tone="brand"
          label="Meus planos de treino"
          description="Ver os anteriores ou voltar a usar um"
          onPress={() => navigate("/workout/plans")}
        />
        <Settings.Row
          icon={Plus}
          tone="brand"
          label="Gerar novo plano"
          description="A partir do seu nível e dos dias disponíveis"
          onPress={() => navigate("/workout/new")}
        />
        <Settings.Row
          icon={SlidersHorizontal}
          tone="brand"
          label="Ajustar preferências de treino"
          description="Dias, duração e músculos em foco"
          onPress={() => navigate("/profile/preferences")}
        />
        <Settings.Row
          icon={History}
          tone="brand"
          label="Histórico de treinos"
          description="Todas as sessões concluídas"
          onPress={() => navigate("/workout/history")}
        />
      </View>
    </BottomSheet>
  )
}

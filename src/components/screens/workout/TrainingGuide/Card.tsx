import { BookOpen } from "lucide-react-native"
import { Settings } from "@/components/common/Settings"

type Props = {
  onPress: () => void
}

export const Card = ({ onPress }: Props) => {
  return (
    <Settings.Section>
      <Settings.Row
        isFirst
        icon={BookOpen}
        tone="brand"
        label="Como funciona o treino"
        description="Tipos de série, RIR e progressão"
        onPress={onPress}
      />
    </Settings.Section>
  )
}

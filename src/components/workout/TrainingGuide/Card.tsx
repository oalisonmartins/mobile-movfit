import { BookOpen } from "lucide-react-native"
import { Settings } from "@/components/Settings"

interface CardProps {
  onPress: () => void
}

export const Card = ({ onPress }: CardProps) => {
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

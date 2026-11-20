import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { BottomSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import { RirScale } from "./RirScale"
import { Section } from "./Section"
import { SetTypes } from "./SetTypes"

type Props = {
  visible: boolean
  onClose: () => void
}

export const Sheet = ({ visible, onClose }: Props) => {
  const {
    theme: { spacing },
  } = useUnistyles()

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title="Como funciona o treino"
    >
      <View style={{ gap: spacing[5] }}>
        <Section
          title="Tipos de série"
          description="Você define no plano. Só a série válida conta para volume e progressão."
        >
          <SetTypes />
        </Section>

        <Section
          title="RIR"
          description="Quantas repetições ainda sairiam ao terminar a série. Mire entre 1 e 3."
        >
          <RirScale />
        </Section>

        <Section
          title="Progressão"
          description="Bateu o topo da faixa de repetições em todas as séries válidas? A próxima sessão sugere mais carga."
        />

        <Section
          title="Descanso"
          description="O cronômetro começa sozinho quando você conclui uma série."
        />

        <Button label="Entendi" size="lg" fullWidth onPress={onClose} />
      </View>
    </BottomSheet>
  )
}

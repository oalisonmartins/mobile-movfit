import { Disclosure } from "@/components/common/Disclosure"
import { Settings } from "@/components/common/Settings"
import { Text } from "@/components/common/Text"
import { MeasurementFields } from "./MeasurementFields"
import { Props } from "./types"

export const BodyMeasurements = (props: Props) => {
  const hasMeasurements = Object.values(props.value).some(measurement => measurement?.trim())

  return (
    <Settings.Section title="Medidas iniciais" variant="form">
      <Text tone="muted">Opcional. Registrar agora cria o ponto de partida da sua evolução.</Text>

      <Disclosure.Root defaultOpen={hasMeasurements}>
        <Disclosure.Trigger openLabel="Registrar medidas agora" closeLabel="Ocultar medidas" />
        <Disclosure.Content>
          <MeasurementFields {...props} />
        </Disclosure.Content>
      </Disclosure.Root>
    </Settings.Section>
  )
}

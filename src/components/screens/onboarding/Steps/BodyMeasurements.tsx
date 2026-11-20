import { FieldError, FieldErrorsImpl, Merge } from "react-hook-form"
import { Disclosure } from "@/components/common/Disclosure"
import { Settings } from "@/components/common/Settings"
import { Text } from "@/components/common/Text"
import { UnitSystem } from "@/enums/profile"
import { EmphasizedMuscle } from "@/enums/workout"
import { BodyMeasurementsSchemaDraft } from "@/schemas/onboarding"
import { MeasurementFields } from "./MeasurementFields"

interface BodyMeasurementsProps {
  value: BodyMeasurementsSchemaDraft
  onChange: (value: BodyMeasurementsSchemaDraft) => void
  errors?: Merge<FieldError, FieldErrorsImpl<BodyMeasurementsSchemaDraft>>
  emphasizedMuscles: EmphasizedMuscle[]
  unitSystem: UnitSystem
}

export const BodyMeasurements = ({
  value,
  emphasizedMuscles,
  unitSystem,
  errors,
  onChange,
}: BodyMeasurementsProps) => {
  const hasMeasurements = Object.values(value).some(measurement =>
    measurement.trim(),
  )

  return (
    <Settings.Section title="Medidas iniciais" variant="form">
      <Text tone="muted">
        Opcional. Registrar agora cria o ponto de partida da sua evolução.
      </Text>

      <Disclosure.Root defaultOpen={hasMeasurements}>
        <Disclosure.Trigger
          openLabel="Registrar medidas agora"
          closeLabel="Ocultar medidas"
        />
        <Disclosure.Content>
          <MeasurementFields
            value={value}
            emphasizedMuscles={emphasizedMuscles}
            unitSystem={unitSystem}
            errors={errors}
            onChange={onChange}
          />
        </Disclosure.Content>
      </Disclosure.Root>
    </Settings.Section>
  )
}

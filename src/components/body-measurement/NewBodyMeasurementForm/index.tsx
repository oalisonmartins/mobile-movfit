import { useState } from "react"
import { View } from "react-native"
import { toast } from "sonner-native"
import { Button } from "@/components/Button"
import { UnitInput } from "@/components/Input"
import { Panel } from "@/components/Panel"
import { BODY_MEASUREMENT_SITE_LABELS } from "@/constants/labels"
import { useTheme } from "@/contexts/theme"
import type { BodyMeasurementSite } from "@/enums/body-measurement"
import { useCreateMeasurement } from "@/hooks/mutations/body-measurement/use-create-measurement"
import { measureText } from "@/schemas/profile"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { formatDecimal } from "@/utils/numbers/format-decimal"
import { parseDecimal } from "@/utils/numbers/parse-decimal"

type NewBodyMeasurementFormProps = {
  sites: BodyMeasurementSite[]
  olderBodyMeasurements: Partial<Record<BodyMeasurementSite, number>>
  lastMeasuredAt?: string
}

export const NewBodyMeasurementForm = ({
  sites,
  olderBodyMeasurements,
  lastMeasuredAt,
}: NewBodyMeasurementFormProps) => {
  const { spacing } = useTheme()

  const [values, setValues] = useState<Partial<Record<BodyMeasurementSite, string>>>({})
  const [errors, setErrors] = useState<Partial<Record<BodyMeasurementSite, string>>>({})

  const { mutate: createBodyMeasurement, isPending: isCreatingBodyMeasurement } = useCreateMeasurement()

  const submit = () => {
    const filledSites = sites.filter(site => values[site]?.trim())
    const nextErrors: typeof errors = {}

    for (const site of filledSites) {
      const result = measureText.safeParse(values[site])

      if (!result.success) {
        nextErrors[site] = result.error.issues[0]?.message
      }
    }

    setErrors(nextErrors)

    if (!filledSites.length) {
      toast.error("Informe ao menos uma medida")
      return
    }

    if (Object.keys(nextErrors).length) {
      return
    }

    createBodyMeasurement(
      {
        date: toApiDate(nowInTimezone()),
        measurements: filledSites.map(site => ({ site, valueInCm: parseDecimal(values[site] ?? "") })),
      },
      {
        onSuccess: () => {
          toast.success("Medidas salvas com sucesso!")
          setValues({})
        },
        onError: error => toast.error(error.message),
      },
    )
  }

  return (
    <Panel.Container>
      <Panel.Header
        title="Nova medição"
        description={
          lastMeasuredAt
            ? `Última em ${lastMeasuredAt} · valores anteriores como referência`
            : "Registre suas primeiras medidas"
        }
      />

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing[3] }}>
        {sites.map(site => (
          <View key={site} style={{ width: "47.5%" }}>
            <UnitInput
              label={BODY_MEASUREMENT_SITE_LABELS[site]}
              unit="cm"
              placeholder={olderBodyMeasurements[site] !== undefined ? formatDecimal(olderBodyMeasurements[site]) : "0"}
              value={values[site] ?? ""}
              onChangeText={text => setValues(previousValues => ({ ...previousValues, [site]: text }))}
              error={errors[site]}
            />
          </View>
        ))}
      </View>

      <Button label="Salvar medição" onPress={submit} loading={isCreatingBodyMeasurement} fullWidth />
    </Panel.Container>
  )
}

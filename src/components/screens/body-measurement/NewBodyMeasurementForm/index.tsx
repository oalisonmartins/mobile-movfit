import { useState } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { toast } from "sonner-native"
import { Button } from "@/components/common/Button"
import { Disclosure } from "@/components/common/Disclosure"
import { UnitInput } from "@/components/common/Input"
import { Panel } from "@/components/common/Panel"
import { Text } from "@/components/common/Text"
import {
  BODY_MEASUREMENT_GENERAL_TIPS,
  BODY_MEASUREMENT_SITE_TIPS,
} from "@/constants/body-measurement-guide"
import { BODY_MEASUREMENT_SITE_LABELS } from "@/constants/labels"
import type { BodyMeasurementSite } from "@/enums/body-measurement"
import { useCreateMeasurement } from "@/hooks/mutations/body-measurement/use-create-measurement"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { measurementText } from "@/schemas/profile"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { formatDecimal } from "@/utils/numbers/format-decimal"
import { parseDecimal } from "@/utils/numbers/parse-decimal"

type Props = {
  sites: BodyMeasurementSite[]
  olderBodyMeasurements: Partial<Record<BodyMeasurementSite, number>>
  lastMeasuredAt?: string
  nextMeasurementHint?: string
}

export const NewBodyMeasurementForm = ({
  sites,
  olderBodyMeasurements,
  lastMeasuredAt,
  nextMeasurementHint,
}: Props) => {
  const {
    theme: { spacing },
  } = useUnistyles()

  const [values, setValues] = useState<
    Partial<Record<BodyMeasurementSite, string>>
  >({})
  const [errors, setErrors] = useState<
    Partial<Record<BodyMeasurementSite, string>>
  >({})

  const { unitSystem, units } = useUnitSystem()
  const {
    mutate: createBodyMeasurement,
    isPending: isCreatingBodyMeasurement,
  } = useCreateMeasurement()

  const submit = () => {
    const filledSites = sites.filter(site => values[site]?.trim())
    const nextErrors: typeof errors = {}

    for (const site of filledSites) {
      const result = measurementText(unitSystem).safeParse(values[site])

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
        measurements: filledSites.map(site => ({
          site,
          value: parseDecimal(values[site] ?? ""),
        })),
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
    <Panel.Root>
      <Panel.Header
        title="Nova medição"
        description={
          lastMeasuredAt && nextMeasurementHint
            ? nextMeasurementHint
            : "Registre suas primeiras medidas"
        }
      />

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing[3] }}>
        {sites.map(site => (
          <View key={site} style={{ width: "47.5%" }}>
            <UnitInput
              label={BODY_MEASUREMENT_SITE_LABELS[site]}
              unit={units.length}
              placeholder={
                olderBodyMeasurements[site] !== undefined
                  ? formatDecimal(olderBodyMeasurements[site])
                  : "0"
              }
              value={values[site] ?? ""}
              onChangeText={text =>
                setValues(previousValues => ({
                  ...previousValues,
                  [site]: text,
                }))
              }
              error={errors[site]}
            />
          </View>
        ))}
      </View>

      <Disclosure.Root defaultOpen={!lastMeasuredAt}>
        <Disclosure.Trigger openLabel="Como medir" closeLabel="Ocultar dicas" />
        <Disclosure.Content>
          <View style={{ gap: spacing[3] }}>
            <View style={{ gap: spacing[1] }}>
              {BODY_MEASUREMENT_GENERAL_TIPS.map(tip => (
                <Text key={tip} variant="sm" tone="secondary">
                  {`• ${tip}`}
                </Text>
              ))}
            </View>
            <View style={{ gap: spacing[2] }}>
              {sites.map(site => (
                <Text key={site} variant="sm" tone="secondary">
                  <Text variant="label">{`${BODY_MEASUREMENT_SITE_LABELS[site]}: `}</Text>
                  {BODY_MEASUREMENT_SITE_TIPS[site]}
                </Text>
              ))}
            </View>
          </View>
        </Disclosure.Content>
      </Disclosure.Root>

      <Button
        label="Salvar medição"
        onPress={submit}
        loading={isCreatingBodyMeasurement}
        fullWidth
      />
    </Panel.Root>
  )
}

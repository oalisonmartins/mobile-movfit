import { format } from "date-fns"
import { BellRing } from "lucide-react-native"
import { useState } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { toast } from "sonner-native"
import { Button, IconButton } from "@/components/common/Button"
import { Input, UnitInput } from "@/components/common/Input"
import { Panel } from "@/components/common/Panel"
import { Text } from "@/components/common/Text"
import { INPUT_DATE_FORMAT } from "@/constants/dates"
import { useRegisterWeight } from "@/hooks/mutations/weight/use-register-weight"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { weightText } from "@/schemas/profile"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { parseInputDate } from "@/utils/dates/parse-input-date"
import { toApiDate } from "@/utils/dates/to-api-date"
import { maskInputDate } from "@/utils/masks/mask-input-date"
import { parseDecimal } from "@/utils/numbers/parse-decimal"

type Props = {
  onOpenReminder: () => void
}

export const RegisterWeightForm = ({ onOpenReminder }: Props) => {
  const {
    theme: { spacing },
  } = useUnistyles()
  const register = useRegisterWeight()
  const { unitSystem, units } = useUnitSystem()
  const [weight, setWeight] = useState("")
  const [date, setDate] = useState(() =>
    format(nowInTimezone(), INPUT_DATE_FORMAT),
  )
  const [errors, setErrors] = useState<{ weight?: string; date?: string }>({})

  const submit = () => {
    const w = weightText(unitSystem).safeParse(weight)
    const iso = parseInputDate(date)
    const next = {
      weight: w.success ? undefined : w.error.issues[0]?.message,
      date: !iso
        ? "Data inválida"
        : iso > toApiDate(nowInTimezone())
          ? "A data não pode ser no futuro"
          : undefined,
    }
    setErrors(next)
    if (next.weight || next.date || !iso) return
    register.mutate(
      { weight: parseDecimal(weight), date: iso },
      {
        onSuccess: () => {
          toast.success("Peso registrado — suas metas foram recalculadas")
          setWeight("")
        },
        onError: e => toast.error(e.message),
      },
    )
  }

  return (
    <Panel.Root>
      <Panel.Header
        title="Registrar peso"
        action={
          <IconButton
            icon={BellRing}
            tone="track"
            accessibilityLabel="Configurar lembrete de pesagem"
            onPress={onOpenReminder}
          />
        }
      />
      <View style={{ flexDirection: "row", gap: spacing[3] }}>
        <View style={{ flex: 1 }}>
          <UnitInput
            label="Peso"
            unit={units.weight}
            placeholder={unitSystem === "IMPERIAL" ? "150,8" : "68,4"}
            value={weight}
            onChangeText={setWeight}
            error={errors.weight}
          />
        </View>
        <View style={{ flex: 1 }}>
          <Input
            label="Data"
            keyboardType="number-pad"
            value={date}
            onChangeText={t => setDate(maskInputDate(t))}
            error={errors.date}
            maxLength={10}
          />
        </View>
      </View>
      <Button
        label="Registrar"
        onPress={submit}
        loading={register.isPending}
        fullWidth
      />
      <Text variant="caption" tone="muted" style={{ textAlign: "center" }}>
        Registrar de novo no mesmo dia substitui o valor.
      </Text>
    </Panel.Root>
  )
}

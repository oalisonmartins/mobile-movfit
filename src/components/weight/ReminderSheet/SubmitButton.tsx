import { Button } from "@/components/Button"
import { useWeightReminderSheet } from "./context"

export const SubmitButton = () => {
  const { submit } = useWeightReminderSheet()

  return <Button label="Salvar" onPress={submit} fullWidth />
}

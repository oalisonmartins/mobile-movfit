import { Button } from "@/components/common/Button"
import { PROGRESS_COPY } from "@/copies/screens/progress"
import { useWeightReminderSheet } from "./context"

export const SubmitButton = () => {
  const { submit } = useWeightReminderSheet()

  return (
    <Button
      label={PROGRESS_COPY.reminderSheet.save}
      size="lg"
      onPress={submit}
      fullWidth
    />
  )
}

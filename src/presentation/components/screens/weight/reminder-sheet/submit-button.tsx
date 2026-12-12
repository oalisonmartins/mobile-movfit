import { Button } from "@/presentation/components/shared/button"
import { PROGRESS_COPY } from "@/presentation/copies/screens/progress"
import { useWeightReminderSheet } from "./context"

export const SubmitButton = () => {
  const { submit } = useWeightReminderSheet()

  return (
    <Button
      label={PROGRESS_COPY.reminderSheet.save}
      size="lg"
      onPress={submit}
      isFullWidth
    />
  )
}

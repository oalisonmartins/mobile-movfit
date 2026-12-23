import { PROGRESS_COPY } from "@/presentation/copies/screens/progress"
import { useWeightReminderSheet } from "@/presentation/hooks/components/use-weight-reminder-sheet"
import { Button } from "@/shared/components/button"

export function SubmitButton() {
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

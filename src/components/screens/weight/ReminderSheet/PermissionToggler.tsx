import { useWeightReminderSheet } from "./context"
import { WeightReminderPermissionToggler } from "./ReminderPermissionToggler"

export const PermissionToggler = () => {
  const { remindersConfig, toggleReminderPermission } = useWeightReminderSheet()

  return (
    <WeightReminderPermissionToggler
      isDefaultAllowed={remindersConfig.isAllowed}
      onTogglePermission={toggleReminderPermission}
    />
  )
}

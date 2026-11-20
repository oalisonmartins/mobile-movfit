import { SwitchRow } from "@/components/common/Input"

type Props = {
  isDefaultAllowed: boolean
  onTogglePermission: (isAllowd: boolean) => void
}

export const WeightReminderPermissionToggler = ({
  isDefaultAllowed,
  onTogglePermission,
}: Props) => {
  return (
    <SwitchRow
      first
      label="Ativar lembrete"
      value={isDefaultAllowed}
      onValueChange={isAllowed => onTogglePermission(isAllowed)}
    />
  )
}

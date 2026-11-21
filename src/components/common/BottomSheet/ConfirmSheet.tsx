import { Trash2 } from "lucide-react-native"
import { type ReactNode } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Button } from "@/components/common/Button"
import type { IconName } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import type { ToneName } from "@/constants/theme"
import { BottomSheet } from "./BottomSheet"
import { ConfirmIcon } from "./ConfirmIcon"

interface SheetAction {
  label: string
  onPress: () => void
  isLoading?: boolean
}

type Props = {
  visible: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  description?: string
  confirmLabel?: string
  cancelLabel?: string
  destructive?: boolean
  loading?: boolean
  icon?: IconName
  tone?: ToneName
  secondaryAction?: SheetAction
  destructiveAction?: SheetAction
  children?: ReactNode
}

export const ConfirmSheet = ({
  visible,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = "Confirmar",
  cancelLabel = "Cancelar",
  destructive,
  loading,
  icon,
  tone = "brand",
  secondaryAction,
  destructiveAction,
  children,
}: Props) => {
  const {
    theme: { colors, spacing },
  } = useUnistyles()
  const hasIconHeader = icon !== undefined

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title={hasIconHeader ? undefined : title}
      description={hasIconHeader ? undefined : description}
      showClose={!hasIconHeader}
    >
      {hasIconHeader ? (
        <View style={{ gap: spacing[4] }}>
          <ConfirmIcon name={icon} tone={tone} />
          <View style={{ gap: spacing[1.5] }}>
            <Text
              variant="sectionTitle"
              color={colors.sheet.title}
              accessibilityRole="header"
            >
              {title}
            </Text>
            {description ? (
              <Text variant="body" color={colors.sheet.description}>
                {description}
              </Text>
            ) : null}
          </View>
        </View>
      ) : null}
      {children}
      <View style={{ gap: spacing[1] }}>
        <Button
          label={confirmLabel}
          variant={destructive ? "destructive" : "primary"}
          size="lg"
          onPress={onConfirm}
          loading={loading}
          fullWidth
        />
        {secondaryAction ? (
          <Button
            label={secondaryAction.label}
            variant="quiet"
            onPress={secondaryAction.onPress}
            loading={secondaryAction.isLoading}
            fullWidth
          />
        ) : null}
        {destructiveAction ? (
          <Button
            label={destructiveAction.label}
            variant="destructiveQuiet"
            icon={Trash2}
            onPress={destructiveAction.onPress}
            loading={destructiveAction.isLoading}
            fullWidth
          />
        ) : null}
        <Button
          label={cancelLabel}
          variant="quiet"
          onPress={onClose}
          fullWidth
        />
      </View>
    </BottomSheet>
  )
}

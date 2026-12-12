import { Trash2 } from "lucide-react-native"
import { type ReactNode } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import type { ToneName } from "@/constants/theme"
import { Button } from "@/presentation/components/shared/button"
import type { IconName } from "@/presentation/components/shared/icon"
import { Text } from "@/presentation/components/shared/text"
import { BottomSheet } from "."
import { ConfirmIcon } from "./confirm-icon"

type SheetAction = {
  label: string
  isLoading?: boolean
  onPress: () => void
}

interface ConfirmSheetProps {
  children?: ReactNode
  isVisible: boolean
  title: string
  description?: string
  confirmLabel?: string
  cancelLabel?: string
  isDestructive?: boolean
  isLoading?: boolean
  icon?: IconName
  tone?: ToneName
  secondaryAction?: SheetAction
  destructiveAction?: SheetAction
  onClose: () => void
  onConfirm: () => void
}

export const ConfirmSheet = ({
  children,
  isVisible,
  title,
  description,
  confirmLabel = "Confirmar",
  cancelLabel = "Cancelar",
  isDestructive,
  isLoading,
  icon,
  tone = "brand",
  secondaryAction,
  destructiveAction,
  onClose,
  onConfirm,
}: ConfirmSheetProps) => {
  const {
    theme: { colors, spacing },
  } = useUnistyles()

  const hasIconHeader = icon !== undefined

  return (
    <BottomSheet
      isVisible={isVisible}
      onClose={onClose}
      title={!hasIconHeader ? title : undefined}
      description={!hasIconHeader ? description : undefined}
      hasCloseButton={!hasIconHeader}
    >
      {hasIconHeader && (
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

            {Boolean(description) && (
              <Text variant="body" color={colors.sheet.description}>
                {description}
              </Text>
            )}
          </View>
        </View>
      )}

      {children}

      <View style={{ gap: spacing[1] }}>
        <Button
          label={confirmLabel}
          variant={isDestructive ? "destructive" : "primary"}
          size="lg"
          onPress={onConfirm}
          isLoading={isLoading}
          isFullWidth
        />

        {!!secondaryAction && (
          <Button
            label={secondaryAction.label}
            variant="quiet"
            onPress={secondaryAction.onPress}
            isLoading={secondaryAction.isLoading}
            isFullWidth
          />
        )}

        <Button
          label={cancelLabel}
          variant="quiet"
          onPress={onClose}
          isFullWidth
        />

        {!!destructiveAction && (
          <Button
            label={destructiveAction.label}
            variant="destructiveQuiet"
            icon={Trash2}
            onPress={destructiveAction.onPress}
            isLoading={destructiveAction.isLoading}
            isFullWidth
          />
        )}
      </View>
    </BottomSheet>
  )
}

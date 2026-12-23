import { Trash2 } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { Button } from "@/shared/components/button"
import { Text } from "@/shared/components/text"
import type { ToneName } from "@/shared/theme"
import type { IconName } from "@/shared/types/icon"
import { ConfirmIcon } from "./confirm-icon"

interface SheetAction {
  label: string
  isLoading?: boolean
  onPress: () => void
}

interface ConfirmSheetProps {
  children?: React.ReactNode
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

export function ConfirmSheet({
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
}: ConfirmSheetProps) {
  const {
    theme: { colors },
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
        <View style={styles.iconHeader}>
          <ConfirmIcon name={icon} tone={tone} />

          <View style={styles.iconHeaderTitle}>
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

      <View style={styles.buttonContainer}>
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

        {destructiveAction && (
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

const styles = StyleSheet.create(theme => {
  return {
    iconHeader: {
      gap: theme.spacing[4],
    },
    iconHeaderTitle: {
      gap: theme.spacing[1.5],
    },
    buttonContainer: {
      gap: theme.spacing[1],
    },
  }
})

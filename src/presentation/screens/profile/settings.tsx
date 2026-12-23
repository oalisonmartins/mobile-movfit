import {
  BellOff,
  CalendarDays,
  Download,
  Droplet,
  Dumbbell,
  LogOut,
  type LucideIcon,
  Trash2,
  Utensils,
} from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { SETTINGS_COPY } from "@/presentation/copies/screens/settings"
import type { UseSettingsReturn } from "@/presentation/hooks/screens/profile/use-settings"
import { ConfirmSheet } from "@/shared/components/bottom-sheet/confirm-sheet"
import { ErrorState, ScreenSkeleton } from "@/shared/components/feedback"
import { BackHeader, Screen } from "@/shared/components/layout"
import { PillSwitch } from "@/shared/components/pill-switch"
import { SelectRow } from "@/shared/components/settings/select-row"
import { SettingsRow } from "@/shared/components/settings/settings-row"
import { SettingsSection } from "@/shared/components/settings/settings-section"
import { SwitchSettingsRow } from "@/shared/components/settings/switch-settings-row"
import { Text } from "@/shared/components/text"
import { spacing, type ToneName } from "@/shared/theme"

const REMINDER_VISUALS: Record<
  UseSettingsReturn["reminders"][number]["id"],
  { icon: LucideIcon; tone: ToneName }
> = {
  workout: { icon: Dumbbell, tone: "brand" },
  hydration: { icon: Droplet, tone: "info" },
  meals: { icon: Utensils, tone: "success" },
  weekly: { icon: CalendarDays, tone: "neutral" },
}

interface SettingsScreenProps extends UseSettingsReturn {}

export function SettingsScreen({
  onBack,
  isLoading,
  errorMessage,
  onRetry,
  theme,
  region,
  reminders,
  notificationsBlocked,
  exportData,
  signoutSheet,
  deleteSheet,
  version,
}: SettingsScreenProps) {
  function renderContent() {
    if (isLoading) {
      return <ScreenSkeleton cards={3} />
    }
    if (errorMessage || !region) {
      return <ErrorState message={errorMessage ?? ""} onRetry={onRetry} />
    }

    return (
      <>
        <View style={styles.group}>
          <Text variant="label" tone="muted" style={styles.groupTitle}>
            {SETTINGS_COPY.appearance}
          </Text>
          <PillSwitch {...theme} />
          <SettingsSection>
            <SelectRow
              isFirst
              label={SETTINGS_COPY.units}
              {...region.unitSystem}
            />
            <SelectRow label={SETTINGS_COPY.language} {...region.locale} />
            <SelectRow
              label={SETTINGS_COPY.timezone}
              sheetTitle={SETTINGS_COPY.timezoneSheet}
              isSearchable
              {...region.timezone}
            />
          </SettingsSection>
        </View>

        <View style={styles.group}>
          <Text variant="label" tone="muted" style={styles.groupTitle}>
            {SETTINGS_COPY.reminders}
          </Text>
          <SettingsSection>
            {notificationsBlocked ? (
              <SettingsRow
                isFirst
                icon={BellOff}
                tone="warning"
                label={SETTINGS_COPY.notificationsBlocked.label}
                description={SETTINGS_COPY.notificationsBlocked.description}
                onPress={notificationsBlocked.onPress}
              />
            ) : null}
            {reminders.map(({ id, ...reminder }, position) => {
              return (
                <SwitchSettingsRow
                  key={id}
                  isFirst={position === 0 && !notificationsBlocked}
                  icon={REMINDER_VISUALS[id].icon}
                  tone={REMINDER_VISUALS[id].tone}
                  {...reminder}
                />
              )
            })}
          </SettingsSection>
        </View>

        <SettingsSection>
          <SettingsRow
            isFirst
            icon={Download}
            label={SETTINGS_COPY.exportData}
            {...exportData}
          />
          <SettingsRow
            icon={LogOut}
            label={SETTINGS_COPY.signout}
            onPress={signoutSheet.onOpen}
          />
        </SettingsSection>

        <SettingsSection>
          <SettingsRow
            isFirst
            icon={Trash2}
            label={SETTINGS_COPY.deleteAccount}
            isDestructive
            onPress={deleteSheet.onOpen}
          />
        </SettingsSection>

        {version ? (
          <Text variant="caption" tone="muted" style={styles.version}>
            {version}
          </Text>
        ) : null}
      </>
    )
  }

  return (
    <Screen
      hasDock={false}
      contentStyle={styles.content}
      header={
        <BackHeader
          title={SETTINGS_COPY.title}
          onBack={onBack}
          backLabel={SETTINGS_COPY.back}
        />
      }
    >
      {renderContent()}
      <ConfirmSheet
        isVisible={signoutSheet.visible}
        onClose={signoutSheet.onClose}
        title={SETTINGS_COPY.signoutSheet.title}
        description={SETTINGS_COPY.signoutSheet.description}
        confirmLabel={SETTINGS_COPY.signoutSheet.confirm}
        isLoading={signoutSheet.loading}
        onConfirm={signoutSheet.onConfirm}
      />
      <ConfirmSheet
        isVisible={deleteSheet.visible}
        onClose={deleteSheet.onClose}
        title={SETTINGS_COPY.deleteSheet.title}
        description={SETTINGS_COPY.deleteSheet.description}
        confirmLabel={SETTINGS_COPY.deleteSheet.confirm}
        isDestructive
        isLoading={deleteSheet.loading}
        onConfirm={deleteSheet.onConfirm}
      />
    </Screen>
  )
}

const styles = StyleSheet.create({
  content: {
    paddingTop: spacing[1],
    gap: spacing[4],
  },
  group: {
    gap: spacing[2],
  },
  groupTitle: {
    paddingHorizontal: spacing[1],
  },
  version: {
    textAlign: "center",
  },
})

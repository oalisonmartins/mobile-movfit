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
import { spacing, type ToneName } from "@/constants/theme"
import { ConfirmSheet } from "@/presentation/components/shared/bottom-sheet/confirm-sheet"
import {
  ErrorState,
  ScreenSkeleton,
} from "@/presentation/components/shared/feedback"
import { BackHeader, Screen } from "@/presentation/components/shared/layout"
import { PillSwitch } from "@/presentation/components/shared/pill-switch"
import { Settings } from "@/presentation/components/shared/settings"
import { Text } from "@/presentation/components/shared/text"
import { SETTINGS_COPY } from "@/presentation/copies/screens/settings"
import type { SettingsState } from "@/presentation/hooks/screens/use-settings"

const REMINDER_VISUALS: Record<
  SettingsState["reminders"][number]["id"],
  { icon: LucideIcon; tone: ToneName }
> = {
  workout: { icon: Dumbbell, tone: "brand" },
  hydration: { icon: Droplet, tone: "info" },
  meals: { icon: Utensils, tone: "success" },
  weekly: { icon: CalendarDays, tone: "neutral" },
}

type Props = SettingsState

export const SettingsScreen = ({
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
}: Props) => {
  const renderContent = () => {
    if (isLoading) return <ScreenSkeleton cards={3} />
    if (errorMessage || !region)
      return <ErrorState message={errorMessage ?? ""} onRetry={onRetry} />

    return (
      <>
        <View style={styles.group}>
          <Text variant="label" tone="muted" style={styles.groupTitle}>
            {SETTINGS_COPY.appearance}
          </Text>
          <PillSwitch {...theme} />
          <Settings.Section>
            <Settings.SelectRow
              isFirst
              label={SETTINGS_COPY.units}
              {...region.unitSystem}
            />
            <Settings.SelectRow
              label={SETTINGS_COPY.language}
              {...region.locale}
            />
            <Settings.SelectRow
              label={SETTINGS_COPY.timezone}
              sheetTitle={SETTINGS_COPY.timezoneSheet}
              isSearchable
              {...region.timezone}
            />
          </Settings.Section>
        </View>

        <View style={styles.group}>
          <Text variant="label" tone="muted" style={styles.groupTitle}>
            {SETTINGS_COPY.reminders}
          </Text>
          <Settings.Section>
            {notificationsBlocked ? (
              <Settings.Row
                isFirst
                icon={BellOff}
                tone="warning"
                label={SETTINGS_COPY.notificationsBlocked.label}
                description={SETTINGS_COPY.notificationsBlocked.description}
                onPress={notificationsBlocked.onPress}
              />
            ) : null}
            {reminders.map(({ id, ...reminder }, position) => (
              <Settings.SwitchRow
                key={id}
                isFirst={position === 0 && !notificationsBlocked}
                icon={REMINDER_VISUALS[id].icon}
                tone={REMINDER_VISUALS[id].tone}
                {...reminder}
              />
            ))}
          </Settings.Section>
        </View>

        <Settings.Section>
          <Settings.Row
            isFirst
            icon={Download}
            label={SETTINGS_COPY.exportData}
            {...exportData}
          />
          <Settings.Row
            icon={LogOut}
            label={SETTINGS_COPY.signout}
            onPress={signoutSheet.onOpen}
          />
        </Settings.Section>

        <Settings.Section>
          <Settings.Row
            isFirst
            icon={Trash2}
            label={SETTINGS_COPY.deleteAccount}
            isDestructive
            onPress={deleteSheet.onOpen}
          />
        </Settings.Section>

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

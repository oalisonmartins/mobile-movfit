import Constants from "expo-constants"
import { router } from "expo-router"
import { Moon, Settings as SettingsIcon, Sun } from "lucide-react-native"
import { useState } from "react"
import { LANGUAGE_OPTIONS } from "@/constants/labels"
import { NOTIFICATION_OPTIONS } from "@/constants/notifications/preferences"
import { UNIT_SYSTEM_OPTIONS } from "@/constants/options"
import type { UnitSystem } from "@/domain/enums/profile"
import { DeleteAccountService } from "@/infrastructure/http/services/user/delete-account-service"
import { ExportUserDataService } from "@/infrastructure/http/services/user/export-user-data-service"
import { toast } from "@/infrastructure/lib/toast"
import { localUserDataService } from "@/infrastructure/storage/local-user-data-service"
import { SETTINGS_COPY } from "@/presentation/copies/screens/settings"
import { useProfile } from "@/presentation/hooks/data/profile/use-profile"
import { useUpdateProfile } from "@/presentation/hooks/data/profile/use-update-profile"
import { useMe } from "@/presentation/hooks/data/user/use-me"
import { useReminderToggle } from "@/presentation/hooks/notifications/use-reminder-toggle"
import useSignout from "@/presentation/hooks/use-signout"
import { useTheme } from "@/presentation/stores/theme"
import { ThemeMode } from "@/presentation/stores/theme/types"
import { getTimezoneOptions } from "@/utils/dates/get-timezone-options"
import { languageFromLocale } from "@/utils/user/language-from-locale"

const TIMEZONES = getTimezoneOptions()

const THEME_OPTIONS: {
  value: ThemeMode
  label: string
  icon: typeof Sun
}[] = [
  { value: "light", label: SETTINGS_COPY.themes.light, icon: Sun },
  { value: "dark", label: SETTINGS_COPY.themes.dark, icon: Moon },
  { value: "system", label: SETTINGS_COPY.themes.system, icon: SettingsIcon },
]

interface RegionOptions {
  unitSystem: UnitSystem
  locale: string
  timezone: string
}

const useSettings = () => {
  const mode = useTheme(({ state }) => state.mode)
  const setMode = useTheme(({ actions }) => actions.setMode)
  const { data: me } = useMe()
  const profile = useProfile(me.id)
  const updateProfile = useUpdateProfile()
  const [isExporting, setIsExporting] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const { signout, isPending: isSigningOut } = useSignout()
  const {
    notifications,
    isPermissionBlocked,
    openNotificationSettings,
    toggleReminder,
  } = useReminderToggle()
  const [draftRegion, setDraftRegion] = useState<RegionOptions | null>(null)
  const [isSignoutOpen, setIsSignoutOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)

  const region: RegionOptions | null =
    draftRegion ??
    (profile.data
      ? {
          unitSystem: profile.data.unitSystem,
          locale: profile.data.locale,
          timezone: profile.data.timezone,
        }
      : null)

  const saveRegion = (nextRegion: RegionOptions) => {
    setDraftRegion(nextRegion)
    updateProfile.mutate(
      {
        ...nextRegion,
        language: languageFromLocale(nextRegion.locale),
      },
      {
        onSuccess: () => {
          setDraftRegion(null)
          toast.success(SETTINGS_COPY.saved)
        },
        onError: error => {
          setDraftRegion(null)
          toast.error(error.message)
        },
      },
    )
  }

  const exportData = async () => {
    setIsExporting(true)

    try {
      await new ExportUserDataService().execute({
        dialogTitle: SETTINGS_COPY.exportDialogTitle,
      })
      toast.success(SETTINGS_COPY.exportReady)
    } catch (error) {
      if (error instanceof Error) toast.error(error.message)
    } finally {
      setIsExporting(false)
    }
  }

  const deleteAccount = async () => {
    setIsDeleting(true)

    try {
      await new DeleteAccountService().execute()
      await localUserDataService.clear()
      toast.success(SETTINGS_COPY.deleteSheet.done)
    } catch (error) {
      if (error instanceof Error) toast.error(error.message)
    } finally {
      setIsDeleting(false)
    }
  }

  const appVersion = Constants.expoConfig?.version

  return {
    onBack: router.back,
    isLoading: profile.isPending,
    errorMessage: profile.isError ? profile.error.message : null,
    onRetry: () => profile.refetch(),
    theme: {
      options: THEME_OPTIONS,
      value: mode,
      onChange: setMode,
      accessibilityLabel: SETTINGS_COPY.themeLabel,
    },
    region: region
      ? {
          unitSystem: {
            value: region.unitSystem,
            options: UNIT_SYSTEM_OPTIONS,
            onChange: (unitSystem: UnitSystem) =>
              saveRegion({ ...region, unitSystem }),
          },
          locale: {
            value: region.locale,
            options: [...LANGUAGE_OPTIONS],
            onChange: (locale: string) => saveRegion({ ...region, locale }),
          },
          timezone: {
            value: region.timezone,
            options: TIMEZONES,
            onChange: (timezone: string) => saveRegion({ ...region, timezone }),
          },
        }
      : null,
    notificationsBlocked: isPermissionBlocked
      ? { onPress: openNotificationSettings }
      : null,
    reminders: NOTIFICATION_OPTIONS.map(option => ({
      id: option.id,
      label: SETTINGS_COPY.reminderLabels[option.id],
      isEnabled: notifications[option.id],
      onValueChange: (isEnabled: boolean) =>
        toggleReminder(option.id, isEnabled),
    })),
    exportData: {
      isLoading: isExporting,
      onPress: exportData,
    },
    signoutSheet: {
      visible: isSignoutOpen,
      onOpen: () => setIsSignoutOpen(true),
      onClose: () => setIsSignoutOpen(false),
      loading: isSigningOut,
      onConfirm: signout,
    },
    deleteSheet: {
      visible: isDeleteOpen,
      onOpen: () => setIsDeleteOpen(true),
      onClose: () => setIsDeleteOpen(false),
      loading: isDeleting,
      onConfirm: deleteAccount,
    },
    version: appVersion ? SETTINGS_COPY.describeVersion(appVersion) : null,
  }
}

export type SettingsState = ReturnType<typeof useSettings>

export default useSettings

import Constants from "expo-constants"
import { router } from "expo-router"
import { Moon, Settings as SettingsIcon, Sun } from "lucide-react-native"
import { useState } from "react"
import type { UnitSystem } from "@/application/adapters/profile"
import { userController } from "@/application/controllers/user-controller"
import { useGetProfile } from "@/application/hooks/data/profile/use-get-profile"
import { useUpdateProfile } from "@/application/hooks/data/profile/use-update-profile"
import { useGetMe } from "@/application/hooks/data/user/use-get-me"
import { LANGUAGE_OPTIONS } from "@/presentation/constants/labels"
import { NOTIFICATION_OPTIONS } from "@/presentation/constants/notification-options"
import { UNIT_SYSTEM_OPTIONS } from "@/presentation/constants/options"
import { SETTINGS_COPY } from "@/presentation/copies/screens/settings"
import { getTimezoneOptions } from "@/presentation/helpers/dates/get-timezone-options"
import { useSignOut } from "@/presentation/hooks/auth/use-sign-out"
import { useReminderToggle } from "@/presentation/hooks/notifications/use-reminder-toggle"
import { useTheme } from "@/presentation/stores/theme"
import { ThemeMode } from "@/presentation/types/stores/theme"
import { languageFromLocale } from "@/shared/helpers/user/language-from-locale"
import { toast } from "@/shared/lib/toast"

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

export function useSettings() {
  const mode = useTheme(({ state }) => {
    return state.mode
  })
  const setMode = useTheme(({ actions }) => {
    return actions.setMode
  })
  const { data: me } = useGetMe()
  const profile = useGetProfile(me.id)
  const updateProfile = useUpdateProfile()
  const [isExporting, setIsExporting] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const { signOut, isPending: isSigningOut } = useSignOut()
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

  function saveRegion(nextRegion: RegionOptions) {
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

  async function exportData() {
    setIsExporting(true)

    try {
      await userController.exportUserData({
        dialogTitle: SETTINGS_COPY.exportDialogTitle,
      })
      toast.success(SETTINGS_COPY.exportReady)
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message)
      }
    } finally {
      setIsExporting(false)
    }
  }

  async function deleteAccount() {
    setIsDeleting(true)

    try {
      await userController.deleteAccount()
      toast.success(SETTINGS_COPY.deleteSheet.done)
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message)
      }
    } finally {
      setIsDeleting(false)
    }
  }

  const appVersion = Constants.expoConfig?.version

  return {
    onBack: router.back,
    isLoading: profile.isPending,
    errorMessage: profile.isError ? profile.error.message : null,
    onRetry: () => {
      return profile.refetch()
    },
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
            onChange: (unitSystem: UnitSystem) => {
              saveRegion({ ...region, unitSystem })
            },
          },
          locale: {
            value: region.locale,
            options: [...LANGUAGE_OPTIONS],
            onChange: (locale: string) => {
              saveRegion({ ...region, locale })
            },
          },
          timezone: {
            value: region.timezone,
            options: TIMEZONES,
            onChange: (timezone: string) => {
              saveRegion({ ...region, timezone })
            },
          },
        }
      : null,
    notificationsBlocked: isPermissionBlocked
      ? { onPress: openNotificationSettings }
      : null,
    reminders: NOTIFICATION_OPTIONS.map(option => {
      return {
        id: option.id,
        label: SETTINGS_COPY.reminderLabels[option.id],
        isEnabled: notifications[option.id],
        onValueChange: (isEnabled: boolean) => {
          return toggleReminder(option.id, isEnabled)
        },
      }
    }),
    exportData: {
      isLoading: isExporting,
      onPress: exportData,
    },
    signoutSheet: {
      visible: isSignoutOpen,
      onOpen: () => {
        setIsSignoutOpen(true)
      },
      onClose: () => {
        setIsSignoutOpen(false)
      },
      loading: isSigningOut,
      onConfirm: signOut,
    },
    deleteSheet: {
      visible: isDeleteOpen,
      onOpen: () => {
        setIsDeleteOpen(true)
      },
      onClose: () => {
        setIsDeleteOpen(false)
      },
      loading: isDeleting,
      onConfirm: deleteAccount,
    },
    version: appVersion ? SETTINGS_COPY.describeVersion(appVersion) : null,
  }
}

export type UseSettingsReturn = ReturnType<typeof useSettings>

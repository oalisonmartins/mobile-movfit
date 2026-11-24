import Constants from "expo-constants"
import { router } from "expo-router"
import { Moon, Settings as SettingsIcon, Sun } from "lucide-react-native"
import { useState } from "react"
import { LANGUAGE_OPTIONS } from "@/constants/labels"
import { NOTIFICATION_OPTIONS } from "@/constants/notifications/preferences"
import { UNIT_SYSTEM_OPTIONS } from "@/constants/options"
import { SETTINGS_COPY } from "@/copies/screens/settings"
import type { UnitSystem } from "@/enums/profile"
import { useDeleteAccount } from "@/hooks/mutations/auth/use-delete-account"
import { useUpdateProfile } from "@/hooks/mutations/profile/use-update-profile"
import { useExportData } from "@/hooks/mutations/settings/use-export-data"
import { useProfile } from "@/hooks/queries/profile/use-profile"
import { useMe } from "@/hooks/queries/user/use-me"
import useSignout from "@/hooks/use-signout"
import { toast } from "@/lib/toast"
import { usePreferences } from "@/stores/preferences"
import { useTheme } from "@/stores/theme"
import { ThemeMode } from "@/stores/theme/types"
import { getTimezoneOptions } from "@/utils/dates/get-timezone-options"
import { languageFromLocale } from "@/utils/language-from-locale"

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
  const exportData = useExportData()
  const deleteAccount = useDeleteAccount()
  const { signout, isPending: isSigningOut } = useSignout()
  const {
    state: { notifications },
    actions: { setNotifications },
  } = usePreferences()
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
    reminders: NOTIFICATION_OPTIONS.map(option => ({
      id: option.id,
      label: SETTINGS_COPY.reminderLabels[option.id],
      value: notifications[option.id],
      onValueChange: (isEnabled: boolean) =>
        setNotifications({
          ...notifications,
          [option.id]: isEnabled,
        }),
    })),
    exportData: {
      isLoading: exportData.isPending,
      onPress: () =>
        exportData.mutate(
          { dialogTitle: SETTINGS_COPY.exportDialogTitle },
          {
            onSuccess: () => toast.success(SETTINGS_COPY.exportReady),
            onError: error => toast.error(error.message),
          },
        ),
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
      loading: deleteAccount.isPending,
      onConfirm: () =>
        deleteAccount.mutate(undefined, {
          onSuccess: () => toast.success(SETTINGS_COPY.deleteSheet.done),
          onError: error => toast.error(error.message),
        }),
    },
    version: appVersion ? SETTINGS_COPY.describeVersion(appVersion) : null,
  }
}

export type SettingsState = ReturnType<typeof useSettings>

export default useSettings

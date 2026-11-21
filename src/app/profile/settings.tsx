import Constants from "expo-constants"
import { router } from "expo-router"
import {
  CalendarDays,
  Crown,
  Download,
  Dumbbell,
  GlassWater,
  Globe,
  KeyRound,
  Languages,
  LogOut,
  type LucideIcon,
  Palette,
  Ruler,
  Target,
  Trash2,
  Utensils,
} from "lucide-react-native"
import { useEffect, useState } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { toast } from "sonner-native"
import { ConfirmSheet } from "@/components/common/BottomSheet"
import { BrandMark } from "@/components/common/BrandMark"
import { ErrorState, ScreenSkeleton } from "@/components/common/Feedback"
import { BackHeader, PageHeader, Screen } from "@/components/common/Layout"
import { Settings } from "@/components/common/Settings"
import { Text } from "@/components/common/Text"
import { PasswordSheet } from "@/components/screens/settings/PasswordSheet"
import { GOAL_LABELS, LANGUAGE_OPTIONS } from "@/constants/labels"
import { UNIT_SYSTEM_OPTIONS } from "@/constants/options"
import { type ToneName } from "@/constants/theme"
import { UnitSystem } from "@/enums/profile"
import { useDeleteAccount } from "@/hooks/mutations/auth/use-delete-account"
import { useUpdateProfile } from "@/hooks/mutations/profile/use-update-profile"
import { useExportData } from "@/hooks/mutations/settings/use-export-data"
import { useProfile } from "@/hooks/queries/profile/use-profile"
import { useSubscription } from "@/hooks/queries/subscription/use-subscription"
import { useMe } from "@/hooks/queries/user/use-me"
import useSignout from "@/hooks/useSignout"
import {
  NOTIFICATION_OPTIONS,
  type NotificationOptionId,
  usePreferences,
} from "@/stores/preferences"
import { type ThemeMode, useThemeStore } from "@/stores/theme"
import { getTimezoneOptions } from "@/utils/dates/get-timezone-options"
import { languageFromLocale } from "@/utils/language-from-locale"

const THEME_OPTIONS: { value: ThemeMode; label: string }[] = [
  { value: "light", label: "Claro" },
  { value: "dark", label: "Escuro" },
  { value: "system", label: "Igual ao sistema" },
]

const TIMEZONES = getTimezoneOptions()

interface NotificationVisual {
  icon: LucideIcon
  tone: ToneName
}

const NOTIFICATION_VISUALS: Record<NotificationOptionId, NotificationVisual> = {
  workout: { icon: Dumbbell, tone: "brand" },
  water: { icon: GlassWater, tone: "info" },
  meals: { icon: Utensils, tone: "success" },
  weekly: { icon: CalendarDays, tone: "pink" },
}

interface Options {
  unitSystem: UnitSystem
  locale: string
  language: string
  timezone: string
}

export const SettingsScreen = () => {
  const {
    theme: { colors, spacing },
  } = useUnistyles()
  const mode = useThemeStore(state => state.mode)
  const setMode = useThemeStore(state => state.setMode)

  const { data: user } = useMe()
  const subscription = useSubscription()

  const updateProfile = useUpdateProfile()
  const exportData = useExportData()
  const deleteAccount = useDeleteAccount()
  const profile = useProfile(user.id)
  const { signout, isPending } = useSignout()
  const notifications = usePreferences(state => state.notifications)
  const setNotifications = usePreferences(state => state.setNotifications)

  const [options, setOptions] = useState<Options | null>(null)
  const [isPasswordOpen, setIsPasswordOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [isSignoutOpen, setIsSignoutOpen] = useState(false)

  useEffect(() => {
    if (profile.data === undefined || options) return

    setOptions({
      unitSystem: profile.data.unitSystem,
      locale: profile.data.locale,
      language: profile.data.language,
      timezone: profile.data.timezone,
    })
  }, [options, profile.data])

  if (profile.isPending || (profile && !options)) {
    return (
      <Screen
        header={<BackHeader title="Configurações" onBack={router.back} />}
      >
        <ScreenSkeleton cards={3} />
      </Screen>
    )
  }

  if (profile.isError || !profile.data || !options) {
    return (
      <Screen
        header={<BackHeader title="Configurações" onBack={router.back} />}
      >
        <ErrorState
          message={profile.error?.message}
          onRetry={() => profile.refetch()}
        />
      </Screen>
    )
  }

  const currentPlan = subscription.data?.plans.find(
    plan => plan.id === subscription.data?.currentPlanId,
  )
  const appVersion = Constants.expoConfig?.version

  const saveOptions = (nextOptions: Options) => {
    const previousOptions = options

    setOptions(nextOptions)
    updateProfile.mutate(
      {
        unitSystem: nextOptions.unitSystem,
        locale: nextOptions.locale,
        language: languageFromLocale(nextOptions.locale),
        timezone: nextOptions.timezone,
      },
      {
        onSuccess: () => toast.success("Configuração salva"),
        onError: error => {
          setOptions(previousOptions)
          toast.error(error.message)
        },
      },
    )
  }

  const toggleNotification = (
    notificationId: NotificationOptionId,
    isEnabled: boolean,
  ) => {
    setNotifications({ ...notifications, [notificationId]: isEnabled })
  }

  return (
    <Screen header={<BackHeader title="Configurações" onBack={router.back} />}>
      <PageHeader title="Configurações" />

      <Settings.Profile
        name={user.name}
        email={user.email}
        onPress={() => router.navigate("/profile/preferences")}
      />

      <Settings.Section title="Conta">
        <Settings.Row
          isFirst
          icon={Target}
          tone="brand"
          label="Perfil e metas"
          value={GOAL_LABELS[profile.data.goal]}
          onPress={() => router.navigate("/profile/preferences")}
        />
        <Settings.Row
          icon={Crown}
          tone="warning"
          label="Assinatura"
          value={currentPlan?.name}
          onPress={() => router.navigate("/profile/subscription")}
        />
        <Settings.Row
          icon={KeyRound}
          label="Alterar senha"
          onPress={() => setIsPasswordOpen(true)}
        />
      </Settings.Section>

      <Settings.Section title="Aparência e região">
        <Settings.SelectRow
          isFirst
          icon={Palette}
          tone="pink"
          label="Tema"
          value={mode}
          options={THEME_OPTIONS}
          onChange={setMode}
        />
        <Settings.SelectRow
          icon={Ruler}
          tone="info"
          label="Unidades"
          value={options.unitSystem}
          options={UNIT_SYSTEM_OPTIONS}
          onChange={unitSystem => saveOptions({ ...options, unitSystem })}
        />
        <Settings.SelectRow
          icon={Languages}
          tone="success"
          label="Idioma"
          value={options.locale}
          options={[...LANGUAGE_OPTIONS]}
          onChange={locale => saveOptions({ ...options, locale })}
        />
        <Settings.SelectRow
          icon={Globe}
          tone="neutral"
          label="Fuso horário"
          sheetTitle="Escolha seu fuso horário"
          isSearchable
          value={options.timezone}
          options={TIMEZONES}
          onChange={timezone => saveOptions({ ...options, timezone })}
        />
      </Settings.Section>

      <Settings.Section
        title="Notificações"
        footer="Os lembretes usam as notificações do aparelho."
      >
        {NOTIFICATION_OPTIONS.map((option, optionIndex) => (
          <Settings.SwitchRow
            key={option.id}
            isFirst={optionIndex === 0}
            icon={NOTIFICATION_VISUALS[option.id].icon}
            tone={NOTIFICATION_VISUALS[option.id].tone}
            label={option.label}
            description={option.description}
            value={notifications[option.id]}
            onValueChange={isEnabled =>
              toggleNotification(option.id, isEnabled)
            }
          />
        ))}
      </Settings.Section>

      <Settings.Section title="Dados e privacidade">
        <Settings.Row
          isFirst
          icon={Download}
          tone="info"
          label="Exportar meus dados"
          description="Enviamos um arquivo para o seu e-mail"
          isLoading={exportData.isPending}
          onPress={() =>
            exportData.mutate(undefined, {
              onSuccess: () =>
                toast.success("Enviaremos o arquivo para o seu e-mail."),
              onError: error => toast.error(error.message),
            })
          }
        />
      </Settings.Section>

      <Settings.Section>
        <Settings.Row
          isFirst
          icon={LogOut}
          label="Sair da conta"
          onPress={() => setIsSignoutOpen(true)}
        />
        <Settings.Row
          icon={Trash2}
          label="Excluir conta"
          isDestructive
          onPress={() => setIsDeleteOpen(true)}
        />
      </Settings.Section>

      {appVersion ? (
        <View
          style={{
            alignItems: "center",
            gap: spacing[1.5],
            paddingTop: spacing[2],
          }}
        >
          <BrandMark
            variant="horizontal"
            height={13}
            color={colors.text.muted}
          />
          <Text variant="caption" tone="muted">
            {appVersion}
          </Text>
        </View>
      ) : null}

      <PasswordSheet
        visible={isPasswordOpen}
        onClose={() => setIsPasswordOpen(false)}
      />
      <ConfirmSheet
        visible={isSignoutOpen}
        onClose={() => setIsSignoutOpen(false)}
        title="Sair da sua conta?"
        description="Você precisará entrar novamente com seu e-mail e senha para acessar o Movfit."
        confirmLabel="Sair"
        loading={isPending}
        onConfirm={signout}
      />
      <ConfirmSheet
        visible={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        title="Excluir sua conta?"
        description="Todos os seus dados — treinos, dieta, peso e medidas — serão apagados. Essa ação não pode ser desfeita."
        confirmLabel="Excluir definitivamente"
        destructive
        loading={deleteAccount.isPending}
        onConfirm={() =>
          deleteAccount.mutate(undefined, {
            onSuccess: () => toast.success("Conta excluída"),
          })
        }
      />
    </Screen>
  )
}

export default SettingsScreen

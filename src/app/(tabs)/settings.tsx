import { Download, KeyRound, LogOut, Save, Trash2 } from "lucide-react-native"
import { useEffect, useState } from "react"
import { View } from "react-native"
import { toast } from "sonner-native"
import { AppTopbar } from "@/components/AppTopbar"
import { BottomSheet, ConfirmSheet } from "@/components/BottomSheet"
import { Button } from "@/components/Button"
import { ErrorState, InfoNote, ScreenSkeleton } from "@/components/Feedback"
import { Combobox, Field, Input, SegmentedTabs, Select, SwitchRow } from "@/components/Input"
import { KeyValueRow, PageHeader, Screen } from "@/components/Layout"
import { Panel } from "@/components/Panel"
import { LANGUAGE_OPTIONS } from "@/constants/labels"
import { UNIT_SYSTEM_OPTIONS } from "@/constants/options"
import { PASSWORD_RULES } from "@/constants/password-rules"
import { useTheme } from "@/contexts/theme"
import { UnitSystem } from "@/enums/profile"
import { useChangePassword } from "@/hooks/mutations/auth/use-change-password"
import { useDeleteAccount } from "@/hooks/mutations/auth/use-delete-account"
import { useSignout } from "@/hooks/mutations/auth/use-signout"
import { useUpdateProfile } from "@/hooks/mutations/profile/use-update-profile"
import { useExportData } from "@/hooks/mutations/settings/use-export-data"
import { useProfile } from "@/hooks/queries/profile/use-profile"
import { useMe } from "@/hooks/queries/user/use-me"
import { NOTIFICATION_OPTIONS, usePreferences } from "@/stores/preferences"
import type { ThemeMode } from "@/stores/theme"
import { getTimezoneOptions } from "@/utils/dates/get-timezone-options"
import { languageFromLocale } from "@/utils/language-from-locale"

const THEME_OPTIONS = [
  { value: "light", label: "Claro" },
  { value: "dark", label: "Escuro" },
  { value: "system", label: "Sistema" },
] as const

const TIMEZONES = getTimezoneOptions()

type Options = {
  unitSystem: UnitSystem
  locale: string
  language: string
  timezone: string
}

export default function SettingsScreen() {
  const { mode, setMode, spacing } = useTheme()

  const { data: user } = useMe()
  const profile = useProfile(user.id)

  const updateProfile = useUpdateProfile()
  const exportData = useExportData()
  const deleteAccount = useDeleteAccount()
  const signout = useSignout()
  const notifications = usePreferences(s => s.notifications)
  const setNotifications = usePreferences(s => s.setNotifications)

  const [options, setOptions] = useState<Options | null>(null)
  const [notif, setNotif] = useState(notifications)
  const [passwordOpen, setPasswordOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [signoutOpen, setSignoutOpen] = useState(false)

  useEffect(() => {
    if (profile.data === undefined || options) {
      return
    }

    setOptions({
      unitSystem: profile.data.unitSystem,
      locale: profile.data.locale,
      language: profile.data.language,
      timezone: profile.data.timezone,
    })
  }, [profile, options])

  useEffect(() => setNotif(notifications), [notifications])

  if (profile.isPending || (profile && !options)) {
    return (
      <Screen header={<AppTopbar />}>
        <ScreenSkeleton cards={3} />
      </Screen>
    )
  }

  if (profile.isError || !profile.data || !options) {
    return (
      <Screen header={<AppTopbar />}>
        <ErrorState message={profile.error?.message} onRetry={() => profile.refetch()} />
      </Screen>
    )
  }

  const save = () => {
    setNotifications(notif)
    updateProfile.mutate(
      {
        unitSystem: options.unitSystem,
        locale: options.locale,
        language: languageFromLocale(options.locale),
        timezone: options.timezone,
      },
      {
        onSuccess: () => {
          toast.success("Configurações salvas")
        },
        onError: e => toast.error(e.message),
      },
    )
  }

  return (
    <Screen header={<AppTopbar />}>
      <PageHeader eyebrow="Sua conta" title="Configurações" />

      <Panel.Container>
        <Panel.Header title="Conta" />
        <View>
          <KeyValueRow first label="Nome" value={user.name} />
          <KeyValueRow label="E-mail" value={user.email} />
        </View>
        <Button label="Sair da conta" icon={LogOut} variant="outline" onPress={() => setSignoutOpen(true)} />
      </Panel.Container>

      <Panel.Container>
        <Panel.Header title="Senha" description="Use uma senha forte, com letras, números e símbolos." />
        <Button label="Alterar senha" icon={KeyRound} variant="outline" onPress={() => setPasswordOpen(true)} />
      </Panel.Container>

      <Panel.Container>
        <Panel.Header title="Notificações" />
        <View>
          {NOTIFICATION_OPTIONS.map((o, i) => (
            <SwitchRow
              key={o.id}
              first={i === 0}
              label={o.label}
              description={o.description}
              value={notif[o.id]}
              onValueChange={v => setNotif({ ...notif, [o.id]: v })}
            />
          ))}
        </View>
      </Panel.Container>

      <Panel.Container>
        <Panel.Header title="Opções do app" />
        <Field label="Tema">
          <SegmentedTabs fullWidth options={[...THEME_OPTIONS]} value={mode} onChange={(v: ThemeMode) => setMode(v)} />
        </Field>
        <Select
          label="Unidades"
          options={UNIT_SYSTEM_OPTIONS}
          value={options.unitSystem}
          onChange={unitSystem => setOptions({ ...options, unitSystem })}
        />
        <Select
          label="Idioma"
          options={[...LANGUAGE_OPTIONS]}
          value={options.locale}
          onChange={locale => setOptions({ ...options, locale })}
        />
        <Combobox
          label="Fuso horário"
          sheetTitle="Escolha seu fuso horário"
          options={TIMEZONES}
          value={options.timezone}
          onChange={timezone => setOptions({ ...options, timezone })}
        />
        <Button label="Salvar" icon={Save} onPress={save} loading={updateProfile.isPending} />
      </Panel.Container>

      <Panel.Container>
        <Panel.Header title="Seus dados" />
        <Button
          label="Exportar meus dados"
          icon={Download}
          variant="outline"
          loading={exportData.isPending}
          onPress={() =>
            exportData.mutate(undefined, {
              onSuccess: () => toast.success("Enviaremos o arquivo para o seu e-mail."),
            })
          }
        />
        <View style={{ gap: spacing[2] }}>
          <Button label="Excluir conta" icon={Trash2} variant="destructive" onPress={() => setDeleteOpen(true)} />
        </View>
      </Panel.Container>

      <PasswordSheet visible={passwordOpen} onClose={() => setPasswordOpen(false)} />
      <ConfirmSheet
        visible={signoutOpen}
        onClose={() => setSignoutOpen(false)}
        title="Sair da sua conta?"
        description="Você precisará entrar novamente com seu e-mail e senha para acessar o Movfit."
        confirmLabel="Sair"
        loading={signout.isPending}
        onConfirm={() => signout.mutate()}
      />
      <ConfirmSheet
        visible={deleteOpen}
        onClose={() => setDeleteOpen(false)}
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

function PasswordSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const change = useChangePassword()
  const [current, setCurrent] = useState("")
  const [next, setNext] = useState("")
  const [error, setError] = useState<string>()

  const submit = () => {
    if (!current) return setError("Informe a senha atual")
    if (!PASSWORD_RULES.every(r => r.test(next))) return setError("A nova senha não atende aos requisitos")
    setError(undefined)
    change.mutate(
      { currentPassword: current, newPassword: next },
      {
        onSuccess: () => {
          toast.success("Senha alterada")
          setCurrent("")
          setNext("")
          onClose()
        },
      },
    )
  }

  return (
    <BottomSheet visible={visible} onClose={onClose} title="Alterar senha">
      <Input
        label="Senha atual"
        secureTextEntry
        value={current}
        onChangeText={setCurrent}
        autoComplete="current-password"
      />
      <Input
        label="Nova senha"
        secureTextEntry
        value={next}
        onChangeText={setNext}
        autoComplete="new-password"
        hint="Mínimo de 8 caracteres, com maiúscula, minúscula, número e símbolo"
        error={error}
      />
      <InfoNote tone="warning">A troca de senha ainda está em desenvolvimento.</InfoNote>
      <Button label="Salvar nova senha" onPress={submit} loading={change.isPending} fullWidth />
    </BottomSheet>
  )
}

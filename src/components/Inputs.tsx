import { Check, ChevronDown, ChevronsUpDown, Minus, Plus, Search } from "lucide-react-native"
import { type ReactNode, useEffect, useMemo, useRef, useState } from "react"
import { Animated, FlatList, Pressable, TextInput, type TextInputProps, View } from "react-native"

import { useTheme } from "@/theme/ThemeProvider"
import { BottomSheet } from "./BottomSheet"
import { type IconComponent, Text } from "./Text"

/* Label + campo + erro/dica */
export function Field({
  label,
  hint,
  error,
  children,
}: {
  label?: string
  hint?: string
  error?: string
  children: ReactNode
}) {
  const { colors, spacing } = useTheme()
  return (
    <View style={{ gap: spacing[1.5] }}>
      {label ? (
        <Text variant="label" color={colors.input.label}>
          {label}
        </Text>
      ) : null}
      {children}
      {error ? (
        <Text variant="caption" color={colors.input.error}>
          {error}
        </Text>
      ) : hint ? (
        <Text variant="caption" color={colors.input.hint}>
          {hint}
        </Text>
      ) : null}
    </View>
  )
}

/* TextInput / UnitInput / TextArea */
export interface TextFieldProps extends TextInputProps {
  label?: string
  hint?: string
  error?: string
  icon?: IconComponent
  /** UnitInput: kg, cm, ml, kcal, g */
  unit?: string
  subtle?: boolean
}

export function TextField({
  label,
  hint,
  error,
  icon: Icon,
  unit,
  multiline,
  subtle,
  style,
  onFocus,
  onBlur,
  ...rest
}: TextFieldProps) {
  const { colors, sizes, radii, spacing, fonts, fontSize } = useTheme()
  const i = colors.input
  const [focused, setFocused] = useState(false)
  const border = error ? i.borderError : focused ? i.borderFocus : i.border
  return (
    <Field label={label} hint={hint} error={error}>
      <View
        style={{
          flexDirection: "row",
          alignItems: multiline ? "flex-start" : "center",
          gap: spacing[2.5],
          minHeight: multiline ? sizes.input.textAreaMinHeight : sizes.input.height,
          paddingHorizontal: sizes.input.paddingX,
          paddingVertical: multiline ? spacing[3] : 0,
          borderRadius: radii.lg,
          borderWidth: focused ? 1.5 : 1,
          borderColor: border,
          backgroundColor: subtle ? i.backgroundSubtle : i.background,
        }}
      >
        {Icon ? <Icon size={sizes.icon.sm} color={i.icon} /> : null}
        <TextInput
          placeholderTextColor={i.placeholder}
          selectionColor={i.selection}
          multiline={multiline}
          maxFontSizeMultiplier={1.4}
          textAlignVertical={multiline ? "top" : "center"}
          accessibilityLabel={label}
          onFocus={e => {
            setFocused(true)
            onFocus?.(e)
          }}
          onBlur={e => {
            setFocused(false)
            onBlur?.(e)
          }}
          style={[
            {
              flex: 1,
              fontFamily: fonts.medium,
              fontSize: fontSize.md,
              color: i.text,
              paddingVertical: 0,
              minHeight: multiline ? 72 : sizes.input.height - 2,
            },
            style,
          ]}
          {...rest}
        />
        {unit ? (
          <Text variant="bodyStrong" color={i.unit} style={{ fontFamily: fonts.semibold }}>
            {unit}
          </Text>
        ) : null}
      </View>
    </Field>
  )
}

export const UnitInput = (p: TextFieldProps & { unit: string }) => <TextField keyboardType="decimal-pad" {...p} />
export const TextArea = (p: TextFieldProps) => <TextField multiline {...p} />

/* Stepper numérico (quantidade em gramas, séries…) */
export function Stepper({
  value,
  onChange,
  step = 10,
  min = 0,
  max = 10000,
  unit,
  label,
}: {
  value: number
  onChange: (v: number) => void
  step?: number
  min?: number
  max?: number
  unit?: string
  label?: string
}) {
  const { colors, sizes, radii, fonts, fontSize, spacing } = useTheme()
  const i = colors.input
  const btn = (Icon: IconComponent, next: number, a11y: string) => (
    <Pressable
      onPress={() => onChange(Math.min(max, Math.max(min, next)))}
      accessibilityRole="button"
      accessibilityLabel={a11y}
      style={({ pressed }) => ({
        width: sizes.minTouch,
        height: sizes.minTouch,
        borderRadius: radii.md,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: pressed ? colors.button.outline.backgroundPressed : colors.surface.subtle,
      })}
    >
      <Icon size={sizes.icon.md} color={i.text} />
    </Pressable>
  )
  return (
    <Field label={label}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: spacing[2],
          padding: 2,
          borderRadius: radii.lg,
          borderWidth: 1,
          borderColor: i.border,
          backgroundColor: i.background,
        }}
      >
        {btn(Minus, value - step, "Diminuir")}
        <View
          style={{ flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: spacing[1] }}
        >
          <TextInput
            value={String(value)}
            onChangeText={t => {
              const n = Number(t.replace(/\D/g, ""))
              onChange(Number.isFinite(n) ? Math.min(max, n) : min)
            }}
            keyboardType="number-pad"
            accessibilityLabel={label ?? "Quantidade"}
            maxFontSizeMultiplier={1.4}
            style={{
              fontFamily: fonts.extrabold,
              fontSize: fontSize.lg,
              color: i.text,
              textAlign: "center",
              minWidth: 48,
              paddingVertical: 0,
            }}
          />
          {unit ? <Text color={i.unit}>{unit}</Text> : null}
        </View>
        {btn(Plus, value + step, "Aumentar")}
      </View>
    </Field>
  )
}

/* Select / Combobox — campo que abre bottom sheet com lista (busca opcional) */
export interface Option<T extends string = string> {
  value: T
  label: string
  description?: string
}

const normalize = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")

export function Select<T extends string>({
  label,
  value,
  options,
  onChange,
  placeholder = "Selecione",
  searchable,
  icon: Icon,
  sheetTitle,
  error,
}: {
  label?: string
  value?: T
  options: Option<T>[]
  onChange: (v: T) => void
  placeholder?: string
  searchable?: boolean
  icon?: IconComponent
  sheetTitle?: string
  error?: string
}) {
  const { colors, sizes, radii, spacing } = useTheme()
  const i = colors.input
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState("")
  const current = options.find(o => o.value === value)
  const filtered = useMemo(
    () => (q ? options.filter(o => normalize(o.label).includes(normalize(q))) : options),
    [q, options],
  )
  const Trailing = searchable ? ChevronsUpDown : ChevronDown
  const close = () => {
    setOpen(false)
    setQ("")
  }

  return (
    <Field label={label} error={error}>
      <Pressable
        onPress={() => setOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={`${label ?? ""} ${current?.label ?? placeholder}`}
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: spacing[2],
          height: sizes.input.height,
          paddingHorizontal: sizes.input.paddingX,
          borderRadius: radii.lg,
          borderWidth: 1,
          borderColor: error ? i.borderError : i.border,
          backgroundColor: i.background,
        }}
      >
        {Icon ? <Icon size={sizes.icon.sm} color={i.icon} /> : null}
        <Text variant="bodyLg" color={current ? i.text : i.placeholder} style={{ flex: 1 }} numberOfLines={1}>
          {current?.label ?? placeholder}
        </Text>
        <Trailing size={sizes.icon.md} color={i.icon} />
      </Pressable>
      <BottomSheet visible={open} onClose={close} title={sheetTitle ?? label} scroll={false}>
        {searchable ? (
          <TextField subtle icon={Search} placeholder="Buscar" value={q} onChangeText={setQ} autoCorrect={false} />
        ) : null}
        <FlatList
          data={filtered}
          keyExtractor={o => o.value}
          style={{ maxHeight: 380 }}
          keyboardShouldPersistTaps="handled"
          initialNumToRender={20}
          renderItem={({ item }) => {
            const on = item.value === value
            return (
              <Pressable
                onPress={() => {
                  onChange(item.value)
                  close()
                }}
                accessibilityRole="radio"
                accessibilityState={{ selected: on }}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  minHeight: 52,
                  borderBottomWidth: 1,
                  borderBottomColor: colors.surface.divider,
                  gap: spacing[2.5],
                }}
              >
                <View style={{ flex: 1 }}>
                  <Text variant="bodyStrong" tone={on ? "brand" : "primary"}>
                    {item.label}
                  </Text>
                  {item.description ? (
                    <Text variant="caption" tone="muted">
                      {item.description}
                    </Text>
                  ) : null}
                </View>
                {on ? <Check size={sizes.icon.md} color={colors.text.brand} /> : null}
              </Pressable>
            )
          }}
        />
      </BottomSheet>
    </Field>
  )
}

export function Combobox<T extends string>(p: Parameters<typeof Select<T>>[0]) {
  return <Select searchable {...p} />
}

/* Switch */
export function Switch({
  value,
  onValueChange,
  accessibilityLabel,
}: {
  value: boolean
  onValueChange: (v: boolean) => void
  accessibilityLabel?: string
}) {
  const { colors, reduceMotion, motion, sizes } = useTheme()
  const s = sizes.switch
  const x = useRef(new Animated.Value(value ? 1 : 0)).current
  useEffect(() => {
    Animated.timing(x, {
      toValue: value ? 1 : 0,
      duration: reduceMotion ? 0 : motion.base,
      useNativeDriver: false,
    }).start()
  }, [value, reduceMotion, x, motion.base])
  const pad = (s.height - s.thumb) / 2
  return (
    <Pressable
      onPress={() => onValueChange(!value)}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={accessibilityLabel}
      hitSlop={10}
    >
      <Animated.View
        style={{
          width: s.width,
          height: s.height,
          borderRadius: s.height / 2,
          padding: pad,
          backgroundColor: x.interpolate({
            inputRange: [0, 1],
            outputRange: [colors.switch.trackOff, colors.switch.trackOn],
          }),
        }}
      >
        <Animated.View
          style={{
            width: s.thumb,
            height: s.thumb,
            borderRadius: s.thumb / 2,
            backgroundColor: colors.switch.thumb,
            transform: [
              { translateX: x.interpolate({ inputRange: [0, 1], outputRange: [0, s.width - s.thumb - pad * 2] }) },
            ],
            elevation: 2,
          }}
        />
      </Animated.View>
    </Pressable>
  )
}

/* Linha com switch (Configurações > Notificações) */
export function SwitchRow({
  label,
  description,
  value,
  onValueChange,
  first,
}: {
  label: string
  description?: string
  value: boolean
  onValueChange: (v: boolean) => void
  first?: boolean
}) {
  const { colors, spacing } = useTheme()
  return (
    <Pressable
      onPress={() => onValueChange(!value)}
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: spacing[3],
        minHeight: 62,
        borderTopWidth: first ? 0 : 1,
        borderTopColor: colors.surface.divider,
      }}
    >
      <View style={{ flex: 1 }}>
        <Text variant="bodyStrong">{label}</Text>
        {description ? (
          <Text variant="caption" tone="muted">
            {description}
          </Text>
        ) : null}
      </View>
      <Switch value={value} onValueChange={onValueChange} accessibilityLabel={label} />
    </Pressable>
  )
}

/* SegmentedTabs — períodos (7d / 30d / 90d), Mensal/Anual, tema… */
export function SegmentedTabs<T extends string>({
  options,
  value,
  onChange,
  size = "default",
  fullWidth,
}: {
  options: Option<T>[]
  value?: T
  onChange: (v: T) => void
  size?: "sm" | "default"
  fullWidth?: boolean
}) {
  const { colors, shadows, radii, spacing } = useTheme()
  const s = colors.segmented
  const h = size === "sm" ? 36 : 40
  return (
    <View
      accessibilityRole="tablist"
      style={{
        flexDirection: "row",
        gap: 2,
        padding: 3,
        borderRadius: radii.md + 2,
        backgroundColor: s.background,
        alignSelf: fullWidth ? "stretch" : "flex-start",
      }}
    >
      {options.map(o => {
        const on = o.value === value
        return (
          <Pressable
            key={o.value}
            onPress={() => onChange(o.value)}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            style={[
              {
                flex: fullWidth ? 1 : undefined,
                minWidth: 48,
                height: h,
                paddingHorizontal: spacing[3],
                borderRadius: radii.sm + 1,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: on ? s.activeBackground : "transparent",
              },
              on && shadows.card,
            ]}
          >
            <Text variant="label" color={on ? s.activeText : s.item}>
              {o.label}
            </Text>
          </Pressable>
        )
      })}
    </View>
  )
}

/* SingleChoice / MultiChoice — cards selecionáveis */
export function ChoiceCard({
  label,
  description,
  selected,
  onPress,
  mode = "single",
}: {
  label: string
  description?: string
  selected: boolean
  onPress: () => void
  mode?: "single" | "multi"
}) {
  const { colors, radii, spacing, sizes } = useTheme()
  const ch = colors.choice
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole={mode === "single" ? "radio" : "checkbox"}
      accessibilityState={mode === "single" ? { selected } : { checked: selected }}
      style={({ pressed }) => ({
        flexDirection: "row",
        alignItems: "center",
        gap: spacing[3],
        minHeight: 56,
        paddingHorizontal: spacing[3.5],
        paddingVertical: spacing[2.5],
        borderRadius: radii.lg,
        borderWidth: 1.5,
        borderColor: selected ? ch.selectedBorder : ch.border,
        backgroundColor: selected ? ch.selectedBackground : ch.background,
        opacity: pressed ? 0.85 : 1,
      })}
    >
      <View style={{ flex: 1 }}>
        <Text variant="bodyStrong" color={selected ? ch.selectedLabel : ch.label}>
          {label}
        </Text>
        {description ? (
          <Text variant="caption" color={ch.description} style={{ marginTop: 2 }}>
            {description}
          </Text>
        ) : null}
      </View>
      {mode === "single" ? (
        <View
          style={{
            width: 20,
            height: 20,
            borderRadius: 10,
            borderWidth: 2,
            borderColor: selected ? ch.selectedBorder : ch.border,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {selected ? <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: ch.radioDot }} /> : null}
        </View>
      ) : (
        <View
          style={{
            width: 22,
            height: 22,
            borderRadius: radii.xs,
            borderWidth: 2,
            borderColor: selected ? ch.selectedBorder : ch.border,
            backgroundColor: selected ? ch.checkBackground : "transparent",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {selected ? <Check size={sizes.icon.xs} color={ch.checkIcon} strokeWidth={3} /> : null}
        </View>
      )}
    </Pressable>
  )
}

export function SingleChoice<T extends string>({
  options,
  value,
  onChange,
  columns = 1,
}: {
  options: Option<T>[]
  value?: T
  onChange: (v: T) => void
  columns?: 1 | 2
}) {
  const { spacing } = useTheme()
  return (
    <View
      accessibilityRole="radiogroup"
      style={{ flexDirection: columns === 2 ? "row" : "column", flexWrap: "wrap", gap: spacing[2] }}
    >
      {options.map(o => (
        <View key={o.value} style={columns === 2 ? { width: "48.5%" } : undefined}>
          <ChoiceCard
            label={o.label}
            description={o.description}
            selected={o.value === value}
            onPress={() => onChange(o.value)}
          />
        </View>
      ))}
    </View>
  )
}

/* Pílula selecionável (preferências, restrições, foco muscular) */
export function ChipToggle({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  const { colors, sizes, radii, spacing } = useTheme()
  const t = colors.chip.toggle
  const Icon = selected ? Check : Plus
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: selected }}
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: spacing[1.5],
        height: sizes.minTouch,
        paddingHorizontal: spacing[3.5],
        borderRadius: radii.full,
        borderWidth: 1.5,
        borderColor: selected ? t.selectedBorder : t.border,
        backgroundColor: selected ? t.selectedBackground : t.background,
      }}
    >
      <Icon size={sizes.icon.xs} color={selected ? t.selectedText : t.icon} strokeWidth={2.4} />
      <Text variant="label" color={selected ? t.selectedText : t.text}>
        {label}
      </Text>
    </Pressable>
  )
}

export function MultiChoice<T extends string>({
  options,
  value,
  onChange,
  max,
}: {
  options: Option<T>[]
  value: T[]
  onChange: (v: T[]) => void
  max?: number
}) {
  const { spacing } = useTheme()
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing[2] }}>
      {options.map(o => {
        const on = value.includes(o.value)
        return (
          <ChipToggle
            key={o.value}
            label={o.label}
            selected={on}
            onPress={() => {
              if (on) onChange(value.filter(x => x !== o.value))
              else if (!max || value.length < max) onChange([...value, o.value])
              else onChange([...value.slice(1), o.value])
            }}
          />
        )
      })}
    </View>
  )
}

/* Pílulas numéricas: dias por semana / refeições por dia */
export function NumberPicker({
  value,
  onChange,
  min,
  max,
  a11ySuffix,
}: {
  value: number
  onChange: (n: number) => void
  min: number
  max: number
  a11ySuffix: string
}) {
  const { colors, radii, spacing, fontSize } = useTheme()
  const p = colors.choice
  const items = Array.from({ length: max - min + 1 }, (_, i) => min + i)
  return (
    <View accessibilityRole="radiogroup" style={{ flexDirection: "row", gap: spacing[1.5] }}>
      {items.map(d => {
        const on = d === value
        return (
          <Pressable
            key={d}
            onPress={() => onChange(d)}
            accessibilityRole="radio"
            accessibilityState={{ selected: on }}
            accessibilityLabel={`${d} ${a11ySuffix}`}
            style={{
              flex: 1,
              height: 52,
              borderRadius: radii.lg,
              borderWidth: 1.5,
              borderColor: on ? p.selectedBorder : p.border,
              backgroundColor: on ? p.pill.selectedBackground : p.pill.background,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text variant="panelTitle" color={on ? p.pill.selectedText : p.pill.text} style={{ fontSize: fontSize.lg }}>
              {d}
            </Text>
          </Pressable>
        )
      })}
    </View>
  )
}

export function DaysPerWeekPicker({
  value,
  onChange,
  min = 1,
  max = 7,
}: {
  value: number
  onChange: (n: number) => void
  min?: number
  max?: number
}) {
  return <NumberPicker value={value} onChange={onChange} min={min} max={max} a11ySuffix="dias por semana" />
}

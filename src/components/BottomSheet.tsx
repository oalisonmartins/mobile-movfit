import { X } from "lucide-react-native"
import { type ReactNode, useEffect, useRef, useState } from "react"
import {
  Animated,
  Easing,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  useWindowDimensions,
  View,
} from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

import { useTheme } from "@/theme/ThemeProvider"
import { Button, IconButton } from "./Button"
import { Text } from "./Text"

/**
 * Bottom sheet — substitui todos os dialogs.
 * Cantos superiores radius-3xl, handle e scrim que fecha ao tocar.
 */
export function BottomSheet({
  visible,
  onClose,
  title,
  description,
  children,
  showClose = true,
  scroll = true,
}: {
  visible: boolean
  onClose: () => void
  title?: string
  description?: string
  children: ReactNode
  showClose?: boolean
  /** false quando o conteúdo já tem uma lista própria (FlatList) */
  scroll?: boolean
}) {
  const { colors, shadows, radii, sizes, spacing, motion, reduceMotion } = useTheme()
  const insets = useSafeAreaInsets()
  const { height } = useWindowDimensions()
  const [mounted, setMounted] = useState(visible)
  const y = useRef(new Animated.Value(1)).current

  useEffect(() => {
    if (visible) {
      setMounted(true)
      Animated.timing(y, {
        toValue: 0,
        duration: reduceMotion ? 0 : motion.sheet,
        easing: Easing.bezier(...motion.easeOut),
        useNativeDriver: true,
      }).start()
    } else {
      Animated.timing(y, {
        toValue: 1,
        duration: reduceMotion ? 0 : motion.slow,
        easing: Easing.in(Easing.ease),
        useNativeDriver: true,
      }).start(() => setMounted(false))
    }
  }, [visible, reduceMotion, y, motion])

  if (!mounted) return null

  const s = colors.sheet

  return (
    <Modal transparent visible={mounted} onRequestClose={onClose} statusBarTranslucent animationType="none">
      <Animated.View
        style={{
          flex: 1,
          backgroundColor: s.scrim,
          opacity: y.interpolate({ inputRange: [0, 1], outputRange: [1, 0] }),
        }}
      >
        <Pressable style={{ flex: 1 }} onPress={onClose} accessibilityRole="button" accessibilityLabel="Fechar" />
      </Animated.View>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ position: "absolute", left: 0, right: 0, bottom: 0 }}
      >
        <Animated.View
          accessibilityViewIsModal
          style={[
            {
              maxHeight: height * sizes.sheet.maxHeightRatio,
              backgroundColor: s.background,
              borderTopLeftRadius: radii["3xl"],
              borderTopRightRadius: radii["3xl"],
              paddingTop: spacing[2.5],
              paddingHorizontal: sizes.sheet.paddingX,
              paddingBottom: Math.max(insets.bottom, spacing[4]) + spacing[3],
              transform: [{ translateY: y.interpolate({ inputRange: [0, 1], outputRange: [0, height] }) }],
            },
            shadows.cardHover,
          ]}
        >
          <View
            style={{
              width: sizes.sheet.handleWidth,
              height: sizes.sheet.handleHeight,
              borderRadius: sizes.sheet.handleHeight,
              backgroundColor: s.handle,
              alignSelf: "center",
              marginBottom: spacing[3.5],
            }}
          />
          {title ? (
            <View
              style={{ flexDirection: "row", alignItems: "flex-start", gap: spacing[3], marginBottom: spacing[3.5] }}
            >
              <View style={{ flex: 1 }}>
                <Text variant="sectionTitle" color={s.title} accessibilityRole="header">
                  {title}
                </Text>
                {description ? (
                  <Text variant="sm" color={s.description} style={{ marginTop: spacing[1] }}>
                    {description}
                  </Text>
                ) : null}
              </View>
              {showClose ? (
                <IconButton
                  icon={X}
                  onPress={onClose}
                  accessibilityLabel="Fechar"
                  tone="track"
                  size={36}
                  iconColor={s.closeButton.icon}
                />
              ) : null}
            </View>
          ) : null}
          {scroll ? (
            <ScrollView
              bounces={false}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ gap: spacing[3.5] }}
            >
              {children}
            </ScrollView>
          ) : (
            <View style={{ gap: spacing[3.5], flexShrink: 1 }}>{children}</View>
          )}
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  )
}

/** Sheet de confirmação (substitui AlertDialog) */
export function ConfirmSheet({
  visible,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = "Confirmar",
  destructive,
  loading,
  children,
}: {
  visible: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  description?: string
  confirmLabel?: string
  destructive?: boolean
  loading?: boolean
  children?: ReactNode
}) {
  const { spacing } = useTheme()
  return (
    <BottomSheet visible={visible} onClose={onClose} title={title} description={description}>
      {children}
      <View style={{ gap: spacing[2.5] }}>
        <Button
          label={confirmLabel}
          variant={destructive ? "destructive" : "primary"}
          onPress={onConfirm}
          loading={loading}
          fullWidth
        />
        <Button label="Cancelar" variant="outline" onPress={onClose} fullWidth />
      </View>
    </BottomSheet>
  )
}

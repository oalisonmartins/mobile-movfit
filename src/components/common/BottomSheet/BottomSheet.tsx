import { X } from "lucide-react-native"
import { type ReactNode, useEffect, useRef, useState } from "react"
import {
  Animated,
  Easing,
  Modal,
  Pressable,
  useWindowDimensions,
  View,
} from "react-native"
import { GestureHandlerRootView } from "react-native-gesture-handler"
import { KeyboardAwareScrollView } from "react-native-keyboard-controller"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { IconButton } from "@/components/common/Button"
import { Text } from "@/components/common/Text"
import { useReduceMotion } from "@/hooks/use-reduce-motion"

type Props = {
  visible: boolean
  onClose: () => void
  title?: string
  description?: string
  children: ReactNode
  showClose?: boolean
  scroll?: boolean
  onDismiss?: () => void
}

export const BottomSheet = ({
  visible,
  onClose,
  title,
  description,
  children,
  showClose = true,
  scroll = true,
  onDismiss,
}: Props) => {
  const {
    theme: { colors, shadows, radii, sizes, spacing, motion },
  } = useUnistyles()
  const reduceMotion = useReduceMotion()
  const insets = useSafeAreaInsets()
  const { height } = useWindowDimensions()
  const [mounted, setMounted] = useState(visible)
  const y = useRef(new Animated.Value(1)).current
  const onDismissRef = useRef(onDismiss)

  useEffect(() => {
    onDismissRef.current = onDismiss
  }, [onDismiss])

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
      }).start(() => {
        setMounted(false)
        onDismissRef.current?.()
      })
    }
  }, [visible, reduceMotion, y, motion])

  if (!mounted) return null

  const s = colors.sheet

  return (
    <Modal
      transparent
      visible={mounted}
      onRequestClose={onClose}
      statusBarTranslucent
      animationType="none"
    >
      <GestureHandlerRootView style={{ flex: 1 }}>
        <Animated.View
          style={{
            flex: 1,
            backgroundColor: s.scrim,
            opacity: y.interpolate({ inputRange: [0, 1], outputRange: [1, 0] }),
          }}
        >
          <Pressable
            style={{ flex: 1 }}
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="Fechar"
          />
        </Animated.View>
        <View
          style={{
            position: "absolute",
            top: insets.top,
            left: 0,
            right: 0,
            bottom: 0,
            justifyContent: "flex-end",
            pointerEvents: "box-none",
          }}
        >
          <Animated.View
            accessibilityViewIsModal
            style={[
              {
                flexShrink: 1,
                maxHeight: height * sizes.sheet.maxHeightRatio,
                backgroundColor: s.background,
                borderTopLeftRadius: radii["3xl"],
                borderTopRightRadius: radii["3xl"],
                paddingTop: spacing[2.5],
                paddingHorizontal: sizes.sheet.paddingX,
                paddingBottom: Math.max(insets.bottom, spacing[4]) + spacing[3],
                transform: [
                  {
                    translateY: y.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, height],
                    }),
                  },
                ],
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
                style={{
                  flexDirection: "row",
                  alignItems: "flex-start",
                  gap: spacing[3],
                  marginBottom: spacing[3.5],
                }}
              >
                <View style={{ flex: 1 }}>
                  <Text
                    variant="sectionTitle"
                    color={s.title}
                    accessibilityRole="header"
                  >
                    {title}
                  </Text>
                  {description ? (
                    <Text
                      variant="sm"
                      color={s.description}
                      style={{ marginTop: spacing[1] }}
                    >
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
              <KeyboardAwareScrollView
                mode="layout"
                bottomOffset={spacing[4]}
                bounces={false}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ gap: spacing[3.5] }}
              >
                {children}
              </KeyboardAwareScrollView>
            ) : (
              <View style={{ gap: spacing[3.5], flexShrink: 1 }}>
                {children}
              </View>
            )}
          </Animated.View>
        </View>
      </GestureHandlerRootView>
    </Modal>
  )
}

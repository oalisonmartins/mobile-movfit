import { X } from "lucide-react-native"
import { type ReactNode, useEffect, useMemo, useRef, useState } from "react"
import {
  Animated,
  Easing,
  Modal,
  PanResponder,
  Pressable,
  useWindowDimensions,
  View,
} from "react-native"
import { GestureHandlerRootView } from "react-native-gesture-handler"
import { KeyboardAwareScrollView } from "react-native-keyboard-controller"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { motion, radii, sizes, spacing } from "@/constants/theme"
import { IconButton } from "@/presentation/components/shared/button"
import { Text } from "@/presentation/components/shared/text"
import { useReduceMotion } from "@/presentation/hooks/use-reduce-motion"

interface BottomSheetProps {
  children: ReactNode
  isVisible: boolean
  title?: string
  description?: string
  hasCloseButton?: boolean
  isScrollable?: boolean
  onClose: () => void
  onDismiss?: () => void
}

export const BottomSheet = ({
  children,
  isVisible,
  title,
  description,
  hasCloseButton = true,
  isScrollable = true,
  onClose,
  onDismiss,
}: BottomSheetProps) => {
  const {
    theme: { colors, shadows },
  } = useUnistyles()

  const reduceMotion = useReduceMotion()
  const insets = useSafeAreaInsets()
  const { height } = useWindowDimensions()

  const [isMounted, setIsMounted] = useState(isVisible)

  const translateY = useRef(new Animated.Value(height)).current
  const onDismissRef = useRef(onDismiss)

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => false,
        onStartShouldSetPanResponderCapture: () => true,
        onMoveShouldSetPanResponder: (_, gesture) => {
          return gesture.dy > 3 && Math.abs(gesture.dy) > Math.abs(gesture.dx)
        },
        onMoveShouldSetPanResponderCapture: (_, gesture) => {
          return gesture.dy > 3 && Math.abs(gesture.dy) > Math.abs(gesture.dx)
        },
        onPanResponderMove: (_, gesture) => {
          translateY.setValue(Math.max(0, gesture.dy))
        },
        onPanResponderRelease: (_, gesture) => {
          const shouldClose = gesture.dy > 120 || gesture.vy > 0.9

          if (shouldClose) {
            onClose()
            return
          }

          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: true,
            damping: 25,
            stiffness: 250,
          }).start()
        },
        onPanResponderTerminate: () => {
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: true,
            damping: 25,
            stiffness: 250,
          }).start()
        },
      }),
    [onClose, translateY],
  )

  useEffect(() => {
    onDismissRef.current = onDismiss
  }, [onDismiss])

  useEffect(() => {
    translateY.stopAnimation()

    if (isVisible) {
      setIsMounted(true)
      translateY.setValue(height)

      Animated.timing(translateY, {
        toValue: 0,
        duration: reduceMotion ? 0 : motion.sheet,
        easing: Easing.bezier(...motion.easeOut),
        useNativeDriver: true,
      }).start()

      return
    }

    Animated.timing(translateY, {
      toValue: height,
      duration: reduceMotion ? 0 : motion.slow,
      easing: Easing.in(Easing.ease),
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) {
        setIsMounted(false)
        onDismissRef.current?.()
      }
    })
  }, [height, isVisible, reduceMotion, translateY])

  if (!isMounted) {
    return null
  }

  return (
    <Modal
      transparent
      visible={isMounted}
      onRequestClose={onClose}
      statusBarTranslucent
      animationType="none"
    >
      <GestureHandlerRootView style={{ flex: 1 }}>
        <Animated.View
          style={{
            flex: 1,
            backgroundColor: colors.sheet.scrim,
            opacity: translateY.interpolate({
              inputRange: [0, height],
              outputRange: [1, 0],
              extrapolate: "clamp",
            }),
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
                backgroundColor: colors.sheet.background,
                borderTopLeftRadius: radii["3xl"],
                borderTopRightRadius: radii["3xl"],
                paddingTop: spacing[2.5],
                paddingHorizontal: sizes.sheet.paddingX,
                paddingBottom: Math.max(insets.bottom, spacing[4]) + spacing[3],
                transform: [{ translateY }],
              },
              shadows.cardHover,
            ]}
          >
            <View
              {...panResponder.panHandlers}
              style={{
                alignSelf: "center",
                paddingVertical: spacing[2.5],
                paddingHorizontal: spacing[4],
              }}
            >
              <View
                style={{
                  width: sizes.sheet.handleWidth,
                  height: sizes.sheet.handleHeight,
                  borderRadius: sizes.sheet.handleHeight,
                  backgroundColor: colors.sheet.handle,
                }}
              />
            </View>

            {!!title && (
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
                    color={colors.sheet.title}
                    accessibilityRole="header"
                  >
                    {title}
                  </Text>

                  {!!description && (
                    <Text
                      variant="sm"
                      color={colors.sheet.description}
                      style={{ marginTop: spacing[1] }}
                    >
                      {description}
                    </Text>
                  )}
                </View>

                {hasCloseButton && (
                  <IconButton
                    icon={X}
                    onPress={onClose}
                    accessibilityLabel="Fechar"
                    tone="track"
                    size={36}
                    iconColor={colors.sheet.closeButton.icon}
                  />
                )}
              </View>
            )}

            {isScrollable ? (
              <KeyboardAwareScrollView
                mode="layout"
                bottomOffset={spacing[4]}
                bounces={false}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ gap: spacing[4] }}
              >
                {children}
              </KeyboardAwareScrollView>
            ) : (
              <View style={{ gap: spacing[4], flexShrink: 1 }}>{children}</View>
            )}
          </Animated.View>
        </View>
      </GestureHandlerRootView>
    </Modal>
  )
}

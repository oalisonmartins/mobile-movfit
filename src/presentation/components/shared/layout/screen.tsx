import { LinearGradient } from "expo-linear-gradient"
import { type ReactNode } from "react"
import {
  RefreshControl,
  ScrollView,
  type ScrollViewProps,
  type StyleProp,
  View,
  type ViewStyle,
} from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { useDockMetrics } from "@/presentation/components/shared/dock"
import { DockFade } from "@/presentation/components/shared/dock-fade"
import { HeaderFade } from "@/presentation/components/shared/header-fade"

interface ScreenProps extends ScrollViewProps {
  children: ReactNode
  hasDock?: boolean
  header?: ReactNode
  footer?: ReactNode
  contentStyle?: StyleProp<ViewStyle>
  isRefreshing?: boolean
  extraBottom?: number
  onRefresh?: () => void
}

export const Screen = ({
  children,
  hasDock = true,
  header,
  footer,
  contentStyle,
  isRefreshing,
  extraBottom = 0,
  onRefresh,
  ...rest
}: ScreenProps) => {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const dockMetrics = useDockMetrics()
  const bottom =
    extraBottom +
    (hasDock
      ? dockMetrics.bottom +
        dockMetrics.height +
        sizes.screen.contentGapAboveDock
      : footer
        ? sizes.screen.contentBottomWithFooter + insets.bottom
        : spacing[6] + insets.bottom)
  return (
    <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
      <ScrollView
        stickyHeaderIndices={header ? [0] : undefined}
        contentContainerStyle={{
          paddingTop: header ? 0 : insets.top,
          paddingBottom: bottom,
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          onRefresh ? (
            <RefreshControl
              refreshing={!!isRefreshing}
              onRefresh={onRefresh}
              tintColor={colors.status.activityIndicator}
              colors={[colors.status.activityIndicator]}
              progressViewOffset={insets.top}
            />
          ) : undefined
        }
        {...rest}
      >
        {header && (
          <View
            style={{
              paddingTop: insets.top,
              backgroundColor: colors.surface.background,
            }}
          >
            <LinearGradient
              pointerEvents="none"
              colors={[colors.topbar.glow, colors.topbar.glowEnd]}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
              style={StyleSheet.absoluteFill}
            />

            {header}

            <HeaderFade />
          </View>
        )}

        <View
          style={[
            {
              paddingHorizontal: sizes.screen.paddingX,
              paddingTop: spacing[2],
              gap: sizes.screen.sectionGap,
            },
            contentStyle,
          ]}
        >
          {children}
        </View>
      </ScrollView>

      {hasDock && <DockFade extraHeight={extraBottom} />}

      {footer}
    </View>
  )
}

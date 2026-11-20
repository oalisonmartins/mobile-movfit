import { LinearGradient } from "expo-linear-gradient"
import { type ReactNode } from "react"
import {
  RefreshControl,
  ScrollView,
  type ScrollViewProps,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { useDockMetrics } from "@/components/common/Dock"
import { DockFade } from "@/components/common/DockFade"
import { HeaderFade } from "@/components/common/HeaderFade"

export const Screen = ({
  children,
  withDock = true,
  header,
  footer,
  contentStyle,
  refreshing,
  onRefresh,
  extraBottom = 0,
  ...rest
}: ScrollViewProps & {
  children: ReactNode
  withDock?: boolean
  header?: ReactNode
  footer?: ReactNode
  contentStyle?: StyleProp<ViewStyle>
  refreshing?: boolean
  onRefresh?: () => void
  extraBottom?: number
}) => {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const dockMetrics = useDockMetrics()
  const bottom =
    extraBottom +
    (withDock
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
              refreshing={!!refreshing}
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
      {withDock ? <DockFade extraHeight={extraBottom} /> : null}
      {footer}
    </View>
  )
}

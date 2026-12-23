import { StyleSheet } from "react-native-unistyles"

export const styles = StyleSheet.create(theme => {
  return {
    container: {
      alignItems: "center",
      justifyContent: "center",
      variants: {
        tone: {
          card: {
            backgroundColor: theme.colors.topbar.iconButton.background,
            borderWidth: 1,
            borderColor: theme.colors.topbar.iconButton.border,
          },
          track: {
            backgroundColor: theme.colors.sheet.closeButton.background,
          },
          ghost: {
            backgroundColor: "transparent",
          },
        },
      },
    },
    dimension: (size: number) => {
      return {
        width: size,
        height: size,
        borderRadius: size / 2,
      }
    },
    pressed: {
      opacity: theme.motion.pressedOpacity,
    },
    badge: {
      position: "absolute",
      top: theme.spacing[1],
      right: theme.spacing[1],
      minWidth: theme.sizes.icon.sm,
      height: theme.sizes.icon.sm,
      paddingHorizontal: 3,
      borderRadius: theme.sizes.icon.sm / 2,
      backgroundColor: theme.colors.topbar.badge.background,
      borderWidth: 2,
      borderColor: theme.colors.topbar.badge.border,
      alignItems: "center",
      justifyContent: "center",
    },
    badgeLabel: {
      color: theme.colors.topbar.badge.text,
      fontSize: theme.fontSize["2xs"] - 2,
      lineHeight: 11,
    },
  }
})

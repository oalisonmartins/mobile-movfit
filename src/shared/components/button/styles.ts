import { StyleSheet } from "react-native-unistyles"

export const styles = StyleSheet.create(theme => {
  return {
    button: {
      borderRadius: theme.radii.control,
      variants: {
        color: {
          primary: {
            backgroundColor: theme.colors.button.primary.background,
            borderColor: theme.colors.button.primary.border,
            borderWidth:
              theme.colors.button.primary.border === "transparent" ? 0 : 1,
          },
          outline: {
            backgroundColor: theme.colors.button.outline.background,
            borderColor: theme.colors.button.outline.border,
            borderWidth:
              theme.colors.button.outline.border === "transparent" ? 0 : 1,
          },
          ghost: {
            backgroundColor: theme.colors.button.ghost.background,
            borderColor: theme.colors.button.ghost.border,
            borderWidth:
              theme.colors.button.ghost.border === "transparent" ? 0 : 1,
          },
          destructive: {
            backgroundColor: theme.colors.button.destructive.background,
            borderColor: theme.colors.button.destructive.border,
            borderWidth:
              theme.colors.button.destructive.border === "transparent" ? 0 : 1,
          },
          quiet: {
            backgroundColor: theme.colors.button.quiet.background,
            borderColor: theme.colors.button.quiet.border,
            borderWidth:
              theme.colors.button.quiet.border === "transparent" ? 0 : 1,
          },
          destructiveQuiet: {
            backgroundColor: theme.colors.button.destructiveQuiet.background,
            borderColor: theme.colors.button.destructiveQuiet.border,
            borderWidth:
              theme.colors.button.destructiveQuiet.border === "transparent"
                ? 0
                : 1,
          },
          featured: {
            backgroundColor: theme.colors.button.featured.background,
            borderColor: theme.colors.button.featured.border,
            borderWidth:
              theme.colors.button.featured.border === "transparent" ? 0 : 1,
          },
        },
        size: {
          sm: { height: theme.sizes.button.sm },
          default: { height: theme.sizes.button.default },
          lg: { height: theme.sizes.button.lg },
        },
        fullWidth: { true: { alignSelf: "stretch" } },
        isBlocked: {
          true: {
            backgroundColor: theme.colors.disabled.background,
            borderColor: theme.colors.disabled.border,
            borderWidth: theme.colors.disabled.border === "transparent" ? 0 : 1,
          },
        },
      },
      compoundVariants: [
        {
          color: "primary",
          isBlocked: false,
          styles: theme.shadows.cta,
        },
      ],
    },
    content: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: theme.spacing[2],
      height: "100%",
      variants: {
        size: {
          sm: { paddingHorizontal: theme.sizes.button.paddingX.sm },
          default: { paddingHorizontal: theme.sizes.button.paddingX.default },
          lg: { paddingHorizontal: theme.sizes.button.paddingX.lg },
        },
      },
    },
    pressedScale: {
      transform: [{ scale: theme.motion.pressedScale }],
    },
    pressed: {
      variants: {
        color: {
          primary: {
            backgroundColor: theme.colors.button.primary.backgroundPressed,
          },
          outline: {
            backgroundColor: theme.colors.button.outline.backgroundPressed,
          },
          ghost: {
            backgroundColor: theme.colors.button.ghost.backgroundPressed,
          },
          destructive: {
            backgroundColor: theme.colors.button.destructive.backgroundPressed,
          },
          quiet: {
            backgroundColor: theme.colors.button.quiet.backgroundPressed,
          },
          destructiveQuiet: {
            backgroundColor:
              theme.colors.button.destructiveQuiet.backgroundPressed,
          },
        },
        isBlocked: {
          true: {
            backgroundColor: theme.colors.disabled.background,
          },
        },
      },
    },
    label: {
      variants: {
        size: {
          lg: { fontSize: theme.fontSize.md },
        },
        color: {
          primary: {
            color: theme.colors.button.primary.text,
          },
          outline: {
            color: theme.colors.button.outline.text,
          },
          ghost: {
            color: theme.colors.button.ghost.text,
          },
          destructive: {
            color: theme.colors.button.destructive.text,
          },
          quiet: {
            color: theme.colors.button.quiet.text,
          },
          destructiveQuiet: {
            color: theme.colors.button.destructiveQuiet.text,
          },
        },
        isBlocked: {
          true: {
            color: theme.colors.disabled.text,
          },
        },
      },
    },
  }
})

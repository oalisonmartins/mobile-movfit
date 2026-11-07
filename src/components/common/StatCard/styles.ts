import { StyleSheet } from "react-native-unistyles"

export const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    minWidth: "45%",
    backgroundColor: theme.colors.statCard.background,
    borderRadius: theme.radii.card,
    borderWidth: 1,
    borderColor: theme.colors.statCard.border,
    padding: theme.spacing[3.5],
    gap: theme.spacing[1.5],
    ...theme.shadows.card,
  },
  pressed: {
    opacity: 0.85,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.spacing[1],
  },
  label: {
    flexShrink: 1,
  },
  value: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: theme.spacing[1],
  },
  footer: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "flex-end",
    gap: theme.spacing[1],
  },
  description: {
    flex: 1,
  },
}))

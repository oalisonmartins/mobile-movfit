export type NextAction = {
  kind: "hydration" | "done" | "workout" | "meal"
  title: string
  description: string
  actionLabel: string | null
  isLoading: boolean
  onPress: () => void
}

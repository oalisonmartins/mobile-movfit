export const keys = {
  users: {
    all: () => ["users"] as const,
    me: () => [...keys.users.all(), "me"] as const,
    profile: (userId: string) =>
      [...keys.users.all(), userId, "profile"] as const,
  },
  dashboard: {
    all: () => ["dashboard"] as const,
    weeklySummary: (weekStart: string) =>
      [...keys.dashboard.all(), "weekly-summary", weekStart] as const,
  },
  hydrations: {
    all: () => ["hydrations"] as const,
    logs: (from: string, to: string) =>
      [...keys.hydrations.all(), "logs", from, to] as const,
    progress: (date: string) =>
      [...keys.hydrations.all(), "progress", date] as const,
  },
  nutritions: {
    all: () => ["nutritions"] as const,
    progress: (day: string) =>
      [...keys.nutritions.all(), "progress", day] as const,
    entries: (from: string, to: string) =>
      [...keys.nutritions.all(), "entries", from, to] as const,
    loggedDays: (from: string, to: string) =>
      [...keys.nutritions.all(), "logged-days", from, to] as const,
  },
  workouts: {
    all: () => ["workouts"] as const,
    plan: () => [...keys.workouts.all(), "plan"] as const,
    plans: () => [...keys.workouts.all(), "plans"] as const,
    planDetail: (workoutPlanId: string) =>
      [...keys.workouts.plans(), workoutPlanId] as const,
    planDays: (workoutPlanId: string) =>
      [...keys.workouts.planDetail(workoutPlanId), "days"] as const,
    streak: (workoutPlanId: string, from: string = "", to: string = "") =>
      [...keys.workouts.planDetail(workoutPlanId), "streak", from, to] as const,
    preference: () => [...keys.workouts.all(), "preference"] as const,
    setTypes: () => [...keys.workouts.all(), "set-types"] as const,
    rejectedExercises: () =>
      [...keys.workouts.all(), "rejected-exercises"] as const,
    progression: (
      workoutExerciseId: string,
      historyKey: string,
      unitSystem: string,
    ) =>
      [
        ...keys.workouts.all(),
        "progression",
        workoutExerciseId,
        historyKey,
        unitSystem,
      ] as const,
  },
  bodyMeasurements: {
    all: () => ["body-measurements"] as const,
    latest: () => [...keys.bodyMeasurements.all(), "latest"] as const,
    suggested: () => [...keys.bodyMeasurements.all(), "suggested"] as const,
    evolution: (sites: string[], from: string = "") =>
      [...keys.bodyMeasurements.all(), "evolution", ...sites, from] as const,
  },
  weights: {
    all: () => ["weights"] as const,
    evolution: (from: string = "", to: string = "") =>
      [...keys.weights.all(), "evolution", from, to] as const,
  },
  diets: {
    all: () => ["diets"] as const,
    active: () => [...keys.diets.all(), "active"] as const,
    list: () => [...keys.diets.all(), "list"] as const,
    detail: (dietId: string) =>
      [...keys.diets.all(), "detail", dietId] as const,
    meals: (dietId: string) => [...keys.diets.detail(dietId), "meals"] as const,
    preference: () => [...keys.diets.all(), "preference"] as const,
    portions: (requestKey: string) =>
      [...keys.diets.all(), "portions", requestKey] as const,
  },
  foods: {
    search: (term: string) => ["foods", term] as const,
    barcode: (barcode: string) => ["foods", "barcode", barcode] as const,
  },
  recipes: {
    all: () => ["recipes"] as const,
    list: (isArchived: boolean) =>
      [...keys.recipes.all(), "list", isArchived] as const,
    detail: (recipeId: string) =>
      [...keys.recipes.all(), "detail", recipeId] as const,
  },
  exercises: {
    all: () => ["exercises"] as const,
    search: (term: string, muscle: string = "") =>
      [...keys.exercises.all(), "search", term, muscle] as const,
  },
  subscriptions: {
    all: () => ["subscriptions"] as const,
  },
  settings: {
    all: () => ["settings"] as const,
  },
  macroTarget: {
    all: () => ["macro-target"] as const,
    me: () => [...keys.macroTarget.all(), "me"] as const,
  },
  healthProfile: {
    all: () => ["health-profile"] as const,
    me: () => [...keys.healthProfile.all(), "me"] as const,
  },
}

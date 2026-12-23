export const keys = {
  users: {
    all: () => {
      return ["users"] as const
    },
    me: () => {
      return [...keys.users.all(), "me"] as const
    },
    profile: (userId: string) => {
      return [...keys.users.all(), userId, "profile"] as const
    },
  },
  dashboard: {
    all: () => {
      return ["dashboard"] as const
    },
    weeklySummary: (weekStart: string) => {
      return [...keys.dashboard.all(), "weekly-summary", weekStart] as const
    },
  },
  hydrations: {
    all: () => {
      return ["hydrations"] as const
    },
    logs: (from: string, to: string) => {
      return [...keys.hydrations.all(), "logs", from, to] as const
    },
    progress: (date: string) => {
      return [...keys.hydrations.all(), "progress", date] as const
    },
  },
  nutritions: {
    all: () => {
      return ["nutritions"] as const
    },
    progress: (day: string) => {
      return [...keys.nutritions.all(), "progress", day] as const
    },
    entries: (from: string, to: string) => {
      return [...keys.nutritions.all(), "entries", from, to] as const
    },
    loggedDays: (from: string, to: string) => {
      return [...keys.nutritions.all(), "logged-days", from, to] as const
    },
  },
  workouts: {
    all: () => {
      return ["workouts"] as const
    },
    plan: () => {
      return [...keys.workouts.all(), "plan"] as const
    },
    plans: () => {
      return [...keys.workouts.all(), "plans"] as const
    },
    planDetail: (workoutPlanId: string) => {
      return [...keys.workouts.plans(), workoutPlanId] as const
    },
    planDays: (workoutPlanId: string) => {
      return [...keys.workouts.planDetail(workoutPlanId), "days"] as const
    },
    streak: (workoutPlanId: string, from: string = "", to: string = "") => {
      return [
        ...keys.workouts.planDetail(workoutPlanId),
        "streak",
        from,
        to,
      ] as const
    },
    preference: () => {
      return [...keys.workouts.all(), "preference"] as const
    },
    setTypes: () => {
      return [...keys.workouts.all(), "set-types"] as const
    },
    rejectedExercises: () => {
      return [...keys.workouts.all(), "rejected-exercises"] as const
    },
    progression: (
      workoutExerciseId: string,
      historyKey: string,
      unitSystem: string,
    ) => {
      return [
        ...keys.workouts.all(),
        "progression",
        workoutExerciseId,
        historyKey,
        unitSystem,
      ] as const
    },
  },
  bodyMeasurements: {
    all: () => {
      return ["body-measurements"] as const
    },
    latest: () => {
      return [...keys.bodyMeasurements.all(), "latest"] as const
    },
    suggested: () => {
      return [...keys.bodyMeasurements.all(), "suggested"] as const
    },
    evolution: (sites: string[], from: string = "") => {
      return [
        ...keys.bodyMeasurements.all(),
        "evolution",
        ...sites,
        from,
      ] as const
    },
  },
  weights: {
    all: () => {
      return ["weights"] as const
    },
    evolution: (from: string = "", to: string = "") => {
      return [...keys.weights.all(), "evolution", from, to] as const
    },
  },
  diets: {
    all: () => {
      return ["diets"] as const
    },
    active: () => {
      return [...keys.diets.all(), "active"] as const
    },
    list: () => {
      return [...keys.diets.all(), "list"] as const
    },
    detail: (dietId: string) => {
      return [...keys.diets.all(), "detail", dietId] as const
    },
    meals: (dietId: string) => {
      return [...keys.diets.detail(dietId), "meals"] as const
    },
    preference: () => {
      return [...keys.diets.all(), "preference"] as const
    },
    portions: (requestKey: string) => {
      return [...keys.diets.all(), "portions", requestKey] as const
    },
  },
  foods: {
    search: (term: string) => {
      return ["foods", term] as const
    },
    barcode: (barcode: string) => {
      return ["foods", "barcode", barcode] as const
    },
  },
  recipes: {
    all: () => {
      return ["recipes"] as const
    },
    list: (isArchived: boolean) => {
      return [...keys.recipes.all(), "list", isArchived] as const
    },
    detail: (recipeId: string) => {
      return [...keys.recipes.all(), "detail", recipeId] as const
    },
  },
  exercises: {
    all: () => {
      return ["exercises"] as const
    },
    search: (term: string, muscle: string = "") => {
      return [...keys.exercises.all(), "search", term, muscle] as const
    },
  },
  subscriptions: {
    all: () => {
      return ["subscriptions"] as const
    },
  },
  settings: {
    all: () => {
      return ["settings"] as const
    },
  },
  macroTarget: {
    all: () => {
      return ["macro-target"] as const
    },
    me: () => {
      return [...keys.macroTarget.all(), "me"] as const
    },
  },
  healthProfile: {
    all: () => {
      return ["health-profile"] as const
    },
    me: () => {
      return [...keys.healthProfile.all(), "me"] as const
    },
  },
}

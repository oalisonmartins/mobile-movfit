import type {
  EmphasizedMuscle,
  ExperienceLevel,
  SessionsDuration,
  TrainingStyle,
  WeekDay,
} from "@/enums/workout"
import { protectedApi } from "@/lib/axios/protected-api"
import type { PaginatedResponse } from "@/types/pagination"
import type {
  SerializedWorkoutPlan,
  WorkoutDay,
  WorkoutPlan,
  WorkoutPlanStreak,
  WorkoutPreference,
} from "@/types/workout"
import type {
  UpdateWorkoutPlanInput,
  WorkoutPlanInput,
} from "@/types/workout-plan-input"
import { fetchAllPages } from "@/utils/api/fetch-all-pages"
import { toApiError } from "@/utils/api/to-api-error"
import { parseWorkoutPlan } from "@/utils/workouts/parse-workout-plan"

interface WorkoutPlanPageResponse
  extends WorkoutPlansResponse,
    PaginatedResponse {}

interface WorkoutPlansResponse {
  workoutPlans: SerializedWorkoutPlan[]
}

interface WorkoutPlanResponse {
  workoutPlan: SerializedWorkoutPlan
}

interface WorkoutDaysResponse {
  workoutDays: WorkoutDay[]
}

interface WorkoutPlanStreakResponse {
  streak: WorkoutPlanStreak
}

interface WorkoutPreferenceResponse {
  workoutPreference: WorkoutPreference
}

interface GetStreakInput {
  workoutPlanId: string
  from?: string
  to?: string
}

export interface UpdateWorkoutPreferenceInput {
  experienceLevel?: ExperienceLevel
  sessionsDuration?: SessionsDuration
  availableWeekDays?: WeekDay[]
  emphasizedMuscles?: EmphasizedMuscle[]
  trainingStyle?: TrainingStyle | null
  weeklyCardioMinutes?: number | null
}

interface UpdateWorkoutPlanParams {
  workoutPlanId: string
  workoutPlan: UpdateWorkoutPlanInput
}

export const workoutService = {
  getActivePlan: async (): Promise<WorkoutPlan | null> => {
    try {
      const {
        data: { workoutPlans },
      } = await protectedApi.get<WorkoutPlansResponse>(
        "/workouts/plans/me/active",
      )
      const [activeWorkoutPlan] = workoutPlans

      return activeWorkoutPlan ? parseWorkoutPlan(activeWorkoutPlan) : null
    } catch (error) {
      throw toApiError(error)
    }
  },
  getPlans: async () => {
    try {
      const pages = await fetchAllPages(async params => {
        const { data } = await protectedApi.get<WorkoutPlanPageResponse>(
          "/workouts/plans/me",
          { params },
        )

        return data
      })

      return pages.flatMap(page => page.workoutPlans).map(parseWorkoutPlan)
    } catch (error) {
      throw toApiError(error)
    }
  },
  getPlan: async (workoutPlanId: string) => {
    try {
      const {
        data: { workoutPlan },
      } = await protectedApi.get<WorkoutPlanResponse>(
        `/workouts/plans/me/${workoutPlanId}`,
      )

      return parseWorkoutPlan(workoutPlan)
    } catch (error) {
      throw toApiError(error)
    }
  },
  getPlanDays: async (workoutPlanId: string) => {
    try {
      const {
        data: { workoutDays },
      } = await protectedApi.get<WorkoutDaysResponse>(
        `/workouts/plans/me/${workoutPlanId}/days`,
      )

      return workoutDays
    } catch (error) {
      throw toApiError(error)
    }
  },
  getStreak: async ({ workoutPlanId, from, to }: GetStreakInput) => {
    try {
      const {
        data: { streak },
      } = await protectedApi.get<WorkoutPlanStreakResponse>(
        `/workouts/plans/me/${workoutPlanId}/streak`,
        { params: { from, to } },
      )

      return streak
    } catch (error) {
      throw toApiError(error)
    }
  },
  getPreference: async () => {
    try {
      const {
        data: { workoutPreference },
      } = await protectedApi.get<WorkoutPreferenceResponse>(
        "/workouts/preferences/me",
      )

      return workoutPreference
    } catch (error) {
      throw toApiError(error)
    }
  },
  updatePreference: async (input: UpdateWorkoutPreferenceInput) => {
    try {
      const {
        data: { workoutPreference },
      } = await protectedApi.patch<WorkoutPreferenceResponse>(
        "/workouts/preferences/me",
        input,
      )

      return workoutPreference
    } catch (error) {
      throw toApiError(error)
    }
  },
  createPlan: async (input: WorkoutPlanInput) => {
    try {
      const {
        data: { workoutPlan },
      } = await protectedApi.post<WorkoutPlanResponse>("/workouts/plans", input)

      return parseWorkoutPlan(workoutPlan)
    } catch (error) {
      throw toApiError(error)
    }
  },
  updatePlan: async ({
    workoutPlanId,
    workoutPlan,
  }: UpdateWorkoutPlanParams) => {
    try {
      const {
        data: { workoutPlan: updatedWorkoutPlan },
      } = await protectedApi.put<WorkoutPlanResponse>(
        `/workouts/plans/me/${workoutPlanId}`,
        workoutPlan,
      )

      return parseWorkoutPlan(updatedWorkoutPlan)
    } catch (error) {
      throw toApiError(error)
    }
  },
  activatePlan: async (workoutPlanId: string) => {
    try {
      await protectedApi.patch<void>(
        `/workouts/plans/me/${workoutPlanId}/activate`,
      )
    } catch (error) {
      throw toApiError(error)
    }
  },
}

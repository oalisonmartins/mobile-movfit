import type { AxiosInstance } from "axios"
import { fetchAllPages } from "@/infrastructure/helpers/api/fetch-all-pages"
import { toApiError } from "@/infrastructure/helpers/api/to-api-error"
import { parseWorkoutPlan } from "@/infrastructure/helpers/workouts/parse-workout-plan"
import type {
  WorkoutDaysResponse,
  WorkoutPlanPageResponse,
  WorkoutPlanResponse,
  WorkoutPlanStreakResponse,
  WorkoutPlansResponse,
  WorkoutPreferenceResponse,
} from "@/infrastructure/http/types/workout"
import type {
  GetWorkoutPlanStreakInput,
  UpdateWorkoutPlanRequest,
  UpdateWorkoutPreferenceInput,
} from "@/shared/contracts/inputs/workout"
import type { WorkoutRepository } from "@/shared/contracts/repositories/workout-repository"
import type {
  WorkoutDay,
  WorkoutPlan,
  WorkoutPlanInput,
  WorkoutPlanStreak,
  WorkoutPreference,
} from "@/shared/contracts/workout"

export class HttpWorkoutRepository implements WorkoutRepository {
  constructor(private readonly api: AxiosInstance) {}

  async activateWorkoutPlan(workoutPlanId: string): Promise<void> {
    try {
      await this.api.put<void>(`/workouts/plans/me/${workoutPlanId}/activation`)
    } catch (error) {
      throw toApiError(error)
    }
  }

  async createWorkoutPlan(input: WorkoutPlanInput): Promise<WorkoutPlan> {
    try {
      const {
        data: { workoutPlan },
      } = await this.api.post<WorkoutPlanResponse>("/workouts/plans", input)

      return parseWorkoutPlan(workoutPlan)
    } catch (error) {
      throw toApiError(error)
    }
  }

  async getActiveWorkoutPlan(): Promise<WorkoutPlan | null> {
    try {
      const {
        data: { workoutPlans },
      } = await this.api.get<WorkoutPlansResponse>("/workouts/plans/me/active")
      const [activeWorkoutPlan] = workoutPlans

      return activeWorkoutPlan ? parseWorkoutPlan(activeWorkoutPlan) : null
    } catch (error) {
      throw toApiError(error)
    }
  }

  async getWorkoutPlanDays(workoutPlanId: string): Promise<WorkoutDay[]> {
    try {
      const {
        data: { workoutDays },
      } = await this.api.get<WorkoutDaysResponse>(
        `/workouts/plans/me/${workoutPlanId}/days`,
      )

      return workoutDays
    } catch (error) {
      throw toApiError(error)
    }
  }

  async getWorkoutPlan(workoutPlanId: string): Promise<WorkoutPlan> {
    try {
      const {
        data: { workoutPlan },
      } = await this.api.get<WorkoutPlanResponse>(
        `/workouts/plans/me/${workoutPlanId}`,
      )

      return parseWorkoutPlan(workoutPlan)
    } catch (error) {
      throw toApiError(error)
    }
  }

  async getWorkoutPlanStreak({
    workoutPlanId,
    from,
    to,
  }: GetWorkoutPlanStreakInput): Promise<WorkoutPlanStreak> {
    try {
      const {
        data: { streak },
      } = await this.api.get<WorkoutPlanStreakResponse>(
        `/workouts/plans/me/${workoutPlanId}/streak`,
        { params: { from, to } },
      )

      return streak
    } catch (error) {
      throw toApiError(error)
    }
  }

  async getWorkoutPlans(): Promise<WorkoutPlan[]> {
    try {
      const pages = await fetchAllPages(async params => {
        const { data } = await this.api.get<WorkoutPlanPageResponse>(
          "/workouts/plans/me",
          { params },
        )

        return data
      })

      return pages
        .flatMap(page => {
          return page.workoutPlans
        })
        .map(parseWorkoutPlan)
    } catch (error) {
      throw toApiError(error)
    }
  }

  async getWorkoutPreference(): Promise<WorkoutPreference> {
    try {
      const {
        data: { workoutPreference },
      } = await this.api.get<WorkoutPreferenceResponse>(
        "/workouts/preferences/me",
      )

      return workoutPreference
    } catch (error) {
      throw toApiError(error)
    }
  }

  async updateWorkoutPlan({
    workoutPlanId,
    workoutPlan,
  }: UpdateWorkoutPlanRequest): Promise<WorkoutPlan> {
    try {
      const {
        data: { workoutPlan: updatedWorkoutPlan },
      } = await this.api.put<WorkoutPlanResponse>(
        `/workouts/plans/me/${workoutPlanId}`,
        workoutPlan,
      )

      return parseWorkoutPlan(updatedWorkoutPlan)
    } catch (error) {
      throw toApiError(error)
    }
  }

  async updateWorkoutPreference(
    input: UpdateWorkoutPreferenceInput,
  ): Promise<WorkoutPreference> {
    try {
      const {
        data: { workoutPreference },
      } = await this.api.patch<WorkoutPreferenceResponse>(
        "/workouts/preferences/me",
        input,
      )

      return workoutPreference
    } catch (error) {
      throw toApiError(error)
    }
  }
}

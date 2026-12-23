import { protectedApi } from "@/application/lib/protected-api"
import { ActivateWorkoutPlanUseCase } from "@/application/usecases/workout/activate-workout-plan-use-case"
import { CreateWorkoutPlanUseCase } from "@/application/usecases/workout/create-workout-plan-use-case"
import { GetActiveWorkoutPlanUseCase } from "@/application/usecases/workout/get-active-workout-plan-use-case"
import { GetWorkoutPlanDaysUseCase } from "@/application/usecases/workout/get-workout-plan-days-use-case"
import { GetWorkoutPlanStreakUseCase } from "@/application/usecases/workout/get-workout-plan-streak-use-case"
import { GetWorkoutPlanUseCase } from "@/application/usecases/workout/get-workout-plan-use-case"
import { GetWorkoutPlansUseCase } from "@/application/usecases/workout/get-workout-plans-use-case"
import { GetWorkoutPreferenceUseCase } from "@/application/usecases/workout/get-workout-preference-use-case"
import { UpdateWorkoutPlanUseCase } from "@/application/usecases/workout/update-workout-plan-use-case"
import { UpdateWorkoutPreferenceUseCase } from "@/application/usecases/workout/update-workout-preference-use-case"
import { HttpWorkoutRepository } from "@/infrastructure/http/repositories/workout-repository"
import type {
  GetWorkoutPlanStreakInput,
  UpdateWorkoutPlanRequest,
  UpdateWorkoutPreferenceInput,
} from "@/shared/contracts/inputs/workout"
import type {
  WorkoutDay,
  WorkoutPlan,
  WorkoutPlanStreak,
  WorkoutPreference,
} from "@/shared/types/workout"
import type { WorkoutPlanInput } from "@/shared/types/workout-plan-input"

export class WorkoutController {
  constructor(
    private readonly activateWorkoutPlanUseCase: Pick<
      ActivateWorkoutPlanUseCase,
      "execute"
    >,
    private readonly createWorkoutPlanUseCase: Pick<
      CreateWorkoutPlanUseCase,
      "execute"
    >,
    private readonly getActiveWorkoutPlanUseCase: Pick<
      GetActiveWorkoutPlanUseCase,
      "execute"
    >,
    private readonly getWorkoutPlanDaysUseCase: Pick<
      GetWorkoutPlanDaysUseCase,
      "execute"
    >,
    private readonly getWorkoutPlanUseCase: Pick<
      GetWorkoutPlanUseCase,
      "execute"
    >,
    private readonly getWorkoutPlanStreakUseCase: Pick<
      GetWorkoutPlanStreakUseCase,
      "execute"
    >,
    private readonly getWorkoutPlansUseCase: Pick<
      GetWorkoutPlansUseCase,
      "execute"
    >,
    private readonly getWorkoutPreferenceUseCase: Pick<
      GetWorkoutPreferenceUseCase,
      "execute"
    >,
    private readonly updateWorkoutPlanUseCase: Pick<
      UpdateWorkoutPlanUseCase,
      "execute"
    >,
    private readonly updateWorkoutPreferenceUseCase: Pick<
      UpdateWorkoutPreferenceUseCase,
      "execute"
    >,
  ) {}

  activateWorkoutPlan(workoutPlanId: string): Promise<void> {
    return this.activateWorkoutPlanUseCase.execute(workoutPlanId)
  }

  createWorkoutPlan(input: WorkoutPlanInput): Promise<WorkoutPlan> {
    return this.createWorkoutPlanUseCase.execute(input)
  }

  getActiveWorkoutPlan(): Promise<WorkoutPlan | null> {
    return this.getActiveWorkoutPlanUseCase.execute()
  }

  getWorkoutPlanDays(workoutPlanId: string): Promise<WorkoutDay[]> {
    return this.getWorkoutPlanDaysUseCase.execute(workoutPlanId)
  }

  getWorkoutPlan(workoutPlanId: string): Promise<WorkoutPlan> {
    return this.getWorkoutPlanUseCase.execute(workoutPlanId)
  }

  getWorkoutPlanStreak(
    input: GetWorkoutPlanStreakInput,
  ): Promise<WorkoutPlanStreak> {
    return this.getWorkoutPlanStreakUseCase.execute(input)
  }

  getWorkoutPlans(): Promise<WorkoutPlan[]> {
    return this.getWorkoutPlansUseCase.execute()
  }

  getWorkoutPreference(): Promise<WorkoutPreference> {
    return this.getWorkoutPreferenceUseCase.execute()
  }

  updateWorkoutPlan(input: UpdateWorkoutPlanRequest): Promise<WorkoutPlan> {
    return this.updateWorkoutPlanUseCase.execute(input)
  }

  updateWorkoutPreference(
    input: UpdateWorkoutPreferenceInput,
  ): Promise<WorkoutPreference> {
    return this.updateWorkoutPreferenceUseCase.execute(input)
  }
}

const workoutRepository = new HttpWorkoutRepository(protectedApi)
export const workoutController = new WorkoutController(
  new ActivateWorkoutPlanUseCase(workoutRepository),
  new CreateWorkoutPlanUseCase(workoutRepository),
  new GetActiveWorkoutPlanUseCase(workoutRepository),
  new GetWorkoutPlanDaysUseCase(workoutRepository),
  new GetWorkoutPlanUseCase(workoutRepository),
  new GetWorkoutPlanStreakUseCase(workoutRepository),
  new GetWorkoutPlansUseCase(workoutRepository),
  new GetWorkoutPreferenceUseCase(workoutRepository),
  new UpdateWorkoutPlanUseCase(workoutRepository),
  new UpdateWorkoutPreferenceUseCase(workoutRepository),
)

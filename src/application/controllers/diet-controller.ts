import { protectedApi } from "@/application/lib/protected-api"
import { ActivateDietUseCase } from "@/application/usecases/diet/activate-diet-use-case"
import { CreateDietUseCase } from "@/application/usecases/diet/create-diet-use-case"
import { DeactivateDietUseCase } from "@/application/usecases/diet/deactivate-diet-use-case"
import { DeleteDietUseCase } from "@/application/usecases/diet/delete-diet-use-case"
import { GetActiveDietUseCase } from "@/application/usecases/diet/get-active-diet-use-case"
import { GetDietMealsUseCase } from "@/application/usecases/diet/get-diet-meals-use-case"
import { GetDietPreferenceUseCase } from "@/application/usecases/diet/get-diet-preference-use-case"
import { GetDietUseCase } from "@/application/usecases/diet/get-diet-use-case"
import { GetDietsUseCase } from "@/application/usecases/diet/get-diets-use-case"
import { PreviewDietPortionsUseCase } from "@/application/usecases/diet/preview-diet-portions-use-case"
import { UpdateDietPreferenceUseCase } from "@/application/usecases/diet/update-diet-preference-use-case"
import { UpdateDietUseCase } from "@/application/usecases/diet/update-diet-use-case"
import { HttpDietRepository } from "@/infrastructure/http/repositories/diet-repository"
import type {
  PreviewDietPortionsInput,
  UpdateDietInput,
} from "@/shared/contracts/inputs/diet"
import type {
  Diet,
  DietMeal,
  DietPreference,
  DietSummary,
  UpdateDietPreferenceInput,
} from "@/shared/types/diet"
import type { DietInput } from "@/shared/types/diet-input"
import type { DietPortionPlan } from "@/shared/types/diet-portion-plan"

export class DietController {
  constructor(
    private readonly activateDietUseCase: Pick<ActivateDietUseCase, "execute">,
    private readonly createDietUseCase: Pick<CreateDietUseCase, "execute">,
    private readonly deactivateDietUseCase: Pick<
      DeactivateDietUseCase,
      "execute"
    >,
    private readonly deleteDietUseCase: Pick<DeleteDietUseCase, "execute">,
    private readonly getActiveDietUseCase: Pick<
      GetActiveDietUseCase,
      "execute"
    >,
    private readonly getDietMealsUseCase: Pick<GetDietMealsUseCase, "execute">,
    private readonly getDietPreferenceUseCase: Pick<
      GetDietPreferenceUseCase,
      "execute"
    >,
    private readonly getDietUseCase: Pick<GetDietUseCase, "execute">,
    private readonly getDietsUseCase: Pick<GetDietsUseCase, "execute">,
    private readonly previewDietPortionsUseCase: Pick<
      PreviewDietPortionsUseCase,
      "execute"
    >,
    private readonly updateDietPreferenceUseCase: Pick<
      UpdateDietPreferenceUseCase,
      "execute"
    >,
    private readonly updateDietUseCase: Pick<UpdateDietUseCase, "execute">,
  ) {}

  activateDiet(dietId: string): Promise<void> {
    return this.activateDietUseCase.execute(dietId)
  }

  createDiet(input: DietInput): Promise<Diet> {
    return this.createDietUseCase.execute(input)
  }

  deactivateDiet(dietId: string): Promise<void> {
    return this.deactivateDietUseCase.execute(dietId)
  }

  deleteDiet(dietId: string): Promise<void> {
    return this.deleteDietUseCase.execute(dietId)
  }

  getActiveDiet(): Promise<Diet | null> {
    return this.getActiveDietUseCase.execute()
  }

  getDietMeals(dietId: string): Promise<DietMeal[]> {
    return this.getDietMealsUseCase.execute(dietId)
  }

  getDietPreference(): Promise<DietPreference> {
    return this.getDietPreferenceUseCase.execute()
  }

  getDiet(dietId: string): Promise<Diet> {
    return this.getDietUseCase.execute(dietId)
  }

  getDiets(): Promise<DietSummary[]> {
    return this.getDietsUseCase.execute()
  }

  previewDietPortions(
    input: PreviewDietPortionsInput,
  ): Promise<DietPortionPlan> {
    return this.previewDietPortionsUseCase.execute(input)
  }

  updateDietPreference(input: UpdateDietPreferenceInput): Promise<void> {
    return this.updateDietPreferenceUseCase.execute(input)
  }

  updateDiet(input: UpdateDietInput): Promise<Diet> {
    return this.updateDietUseCase.execute(input)
  }
}

const dietRepository = new HttpDietRepository(protectedApi)
export const dietController = new DietController(
  new ActivateDietUseCase(dietRepository),
  new CreateDietUseCase(dietRepository),
  new DeactivateDietUseCase(dietRepository),
  new DeleteDietUseCase(dietRepository),
  new GetActiveDietUseCase(dietRepository),
  new GetDietMealsUseCase(dietRepository),
  new GetDietPreferenceUseCase(dietRepository),
  new GetDietUseCase(dietRepository),
  new GetDietsUseCase(dietRepository),
  new PreviewDietPortionsUseCase(dietRepository),
  new UpdateDietPreferenceUseCase(dietRepository),
  new UpdateDietUseCase(dietRepository),
)

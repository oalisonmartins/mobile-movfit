import { protectedApi } from "@/application/lib/protected-api"
import { AddRecipeToMealUseCase } from "@/application/usecases/recipe/add-recipe-to-meal-use-case"
import { ArchiveRecipeUseCase } from "@/application/usecases/recipe/archive-recipe-use-case"
import { CreateRecipeUseCase } from "@/application/usecases/recipe/create-recipe-use-case"
import { DeleteRecipeUseCase } from "@/application/usecases/recipe/delete-recipe-use-case"
import { GetRecipeUseCase } from "@/application/usecases/recipe/get-recipe-use-case"
import { GetRecipesUseCase } from "@/application/usecases/recipe/get-recipes-use-case"
import { RemoveRecipeFromMealUseCase } from "@/application/usecases/recipe/remove-recipe-from-meal-use-case"
import { UnarchiveRecipeUseCase } from "@/application/usecases/recipe/unarchive-recipe-use-case"
import { UpdateRecipeUseCase } from "@/application/usecases/recipe/update-recipe-use-case"
import { HttpRecipeRepository } from "@/infrastructure/http/repositories/recipe-repository"
import type {
  MealRecipeInput,
  UpdateRecipeInput,
} from "@/shared/contracts/inputs/recipe"
import type { RecipeDetail } from "@/shared/contracts/recipe-detail"
import type { Recipe, RecipeInput, RecipesResult } from "@/shared/types/recipe"

export class RecipeController {
  constructor(
    private readonly addRecipeToMealUseCase: Pick<
      AddRecipeToMealUseCase,
      "execute"
    >,
    private readonly archiveRecipeUseCase: Pick<
      ArchiveRecipeUseCase,
      "execute"
    >,
    private readonly createRecipeUseCase: Pick<CreateRecipeUseCase, "execute">,
    private readonly deleteRecipeUseCase: Pick<DeleteRecipeUseCase, "execute">,
    private readonly getRecipeUseCase: Pick<GetRecipeUseCase, "execute">,
    private readonly getRecipesUseCase: Pick<GetRecipesUseCase, "execute">,
    private readonly removeRecipeFromMealUseCase: Pick<
      RemoveRecipeFromMealUseCase,
      "execute"
    >,
    private readonly unarchiveRecipeUseCase: Pick<
      UnarchiveRecipeUseCase,
      "execute"
    >,
    private readonly updateRecipeUseCase: Pick<UpdateRecipeUseCase, "execute">,
  ) {}

  addRecipeToMeal(input: MealRecipeInput): Promise<void> {
    return this.addRecipeToMealUseCase.execute(input)
  }

  archiveRecipe(recipeId: string): Promise<void> {
    return this.archiveRecipeUseCase.execute(recipeId)
  }

  createRecipe(input: RecipeInput): Promise<Recipe> {
    return this.createRecipeUseCase.execute(input)
  }

  deleteRecipe(recipeId: string): Promise<void> {
    return this.deleteRecipeUseCase.execute(recipeId)
  }

  getRecipe(recipeId: string): Promise<RecipeDetail> {
    return this.getRecipeUseCase.execute(recipeId)
  }

  getRecipes(isArchived?: boolean): Promise<RecipesResult> {
    return this.getRecipesUseCase.execute(isArchived)
  }

  removeRecipeFromMeal(input: MealRecipeInput): Promise<void> {
    return this.removeRecipeFromMealUseCase.execute(input)
  }

  unarchiveRecipe(recipeId: string): Promise<void> {
    return this.unarchiveRecipeUseCase.execute(recipeId)
  }

  updateRecipe(input: UpdateRecipeInput): Promise<Recipe> {
    return this.updateRecipeUseCase.execute(input)
  }
}

const recipeRepository = new HttpRecipeRepository(protectedApi)
export const recipeController = new RecipeController(
  new AddRecipeToMealUseCase(recipeRepository),
  new ArchiveRecipeUseCase(recipeRepository),
  new CreateRecipeUseCase(recipeRepository),
  new DeleteRecipeUseCase(recipeRepository),
  new GetRecipeUseCase(recipeRepository),
  new GetRecipesUseCase(recipeRepository),
  new RemoveRecipeFromMealUseCase(recipeRepository),
  new UnarchiveRecipeUseCase(recipeRepository),
  new UpdateRecipeUseCase(recipeRepository),
)

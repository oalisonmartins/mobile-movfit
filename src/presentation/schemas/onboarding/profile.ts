import z from "zod"
import {
  ACTIVITY_LEVELS,
  BIOLOGICAL_SEXES,
  GOALS,
  UNIT_SYSTEMS,
  UnitSystem,
} from "@/application/adapters/profile"
import { describeRange } from "@/presentation/helpers/describe-range"
import { birthDateTextSchema } from "../birth-date-text"
import { heightTextSchema } from "../height-text"
import { weightTextSchema } from "../weight-text"

export function profileSchema(unitSystem: UnitSystem) {
  return z.object({
    goal: z.enum(GOALS, "Selecione seu objetivo"),
    biologicalSex: z.enum(BIOLOGICAL_SEXES, "Selecione o sexo biológico"),
    birthDate: birthDateTextSchema,
    unitSystem: z.enum(UNIT_SYSTEMS, "Selecione o sistema de medidas"),
    height: heightTextSchema(unitSystem),
    currentWeight: weightTextSchema(unitSystem),
    targetWeight: z
      .string()
      .trim()
      .refine(
        value => {
          return !value || weightTextSchema(unitSystem).safeParse(value).success
        },
        `Peso ${describeRange(unitSystem, "weight")}`,
      )
      .optional(),
    activityLevel: z.enum(ACTIVITY_LEVELS, "Selecione o nível de atividade"),
    timezone: z.string().nonempty("Selecione o fuso horário"),
    locale: z.string().min(2),
  })
}

export type ProfileSchema = z.infer<ReturnType<typeof profileSchema>>
export type DraftProfileSchema = Partial<
  z.input<ReturnType<typeof profileSchema>>
>

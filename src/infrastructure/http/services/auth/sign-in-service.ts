import { StartSessionService } from "@/infrastructure/http/services/session/start-session-service"
import type { Tokens } from "@/infrastructure/http/types/auth"
import { SignInInput } from "@/infrastructure/http/types/auth"
import { publicApi } from "@/infrastructure/lib/axios/public-api"
import { useSession } from "@/presentation/stores/session"
import { toApiError } from "@/utils/api/to-api-error"

export class SignInService {
  async execute({ email, password }: SignInInput): Promise<void> {
    try {
      const { data: tokens } = await publicApi.post<Tokens>("/auth/signin", {
        email,
        password,
      })
      await new StartSessionService().execute(tokens)
    } catch (err) {
      useSession.getState().actions.clearSession()
      throw toApiError(err)
    }
  }
}

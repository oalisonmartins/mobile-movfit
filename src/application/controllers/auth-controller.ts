import { protectedApi } from "@/application/lib/protected-api"
import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import { localUserData } from "@/application/storage/local-user-data"
import { useSession } from "@/application/stores/session"
import { ChangePasswordUseCase } from "@/application/usecases/auth/change-password-use-case"
import { ForgotPasswordUseCase } from "@/application/usecases/auth/forgot-password-use-case"
import { ResetPasswordUseCase } from "@/application/usecases/auth/reset-password-use-case"
import { SignInUseCase } from "@/application/usecases/auth/sign-in-use-case"
import { SignOutUseCase } from "@/application/usecases/auth/sign-out-use-case"
import { SignUpUseCase } from "@/application/usecases/auth/sign-up-use-case"
import { SocialSignInUseCase } from "@/application/usecases/auth/social-sign-in-use-case"
import { StartSessionUseCase } from "@/application/usecases/session/start-session-use-case"
import { SyncPendingWorkoutSessionsUseCase } from "@/application/usecases/workout-session/sync-pending-workout-sessions-use-case"
import { isAppleSignInAvailable } from "@/infrastructure/http/helpers/is-apple-sign-in-available"
import { HttpAuthRepository } from "@/infrastructure/http/repositories/auth-repository"
import { HttpProfileRepository } from "@/infrastructure/http/repositories/profile-repository"
import { HttpUserRepository } from "@/infrastructure/http/repositories/user-repository"
import { HttpWorkoutSessionRepository } from "@/infrastructure/http/repositories/workout-session-repository"
import type {
  ChangePasswordInput,
  ChangePasswordOutput,
  ForgotPasswordInput,
  ResetPasswordInput,
  SignInInput,
  SignUpInput,
} from "@/shared/contracts/inputs/auth"
import type { SocialProvider } from "@/shared/types/social-sign-in"

export class AuthController {
  constructor(
    private readonly checkAppleSignIn: () => Promise<boolean>,
    private readonly changePasswordUseCase: Pick<
      ChangePasswordUseCase,
      "execute"
    >,
    private readonly forgotPasswordUseCase: Pick<
      ForgotPasswordUseCase,
      "execute"
    >,
    private readonly resetPasswordUseCase: Pick<
      ResetPasswordUseCase,
      "execute"
    >,
    private readonly signInUseCase: Pick<SignInUseCase, "execute">,
    private readonly signOutUseCase: Pick<SignOutUseCase, "execute">,
    private readonly signUpUseCase: Pick<SignUpUseCase, "execute">,
    private readonly socialSignInUseCase: Pick<SocialSignInUseCase, "execute">,
  ) {}

  async changePassword(
    input: ChangePasswordInput,
  ): Promise<ChangePasswordOutput> {
    const tokens = await this.changePasswordUseCase.execute(input)
    useSession.getState().actions.setTokens(tokens)
    await queryClient.invalidateQueries({ queryKey: keys.users.me() })
    return tokens
  }

  forgotPassword(input: ForgotPasswordInput): Promise<void> {
    return this.forgotPasswordUseCase.execute(input)
  }

  async resetPassword(input: ResetPasswordInput): Promise<void> {
    await this.resetPasswordUseCase.execute(input)
    if (useSession.getState().state.tokens) {
      await this.signOut()
    }
  }

  signIn(input: SignInInput): Promise<void> {
    return this.signInUseCase.execute(input)
  }

  signOut(): Promise<void> {
    return this.signOutUseCase.execute()
  }

  signUp(input: SignUpInput): Promise<void> {
    return this.signUpUseCase.execute(input)
  }

  socialSignIn(provider: SocialProvider): Promise<void> {
    return this.socialSignInUseCase.execute(provider)
  }

  isAppleSignInAvailable() {
    return this.checkAppleSignIn()
  }
}

const authRepository = new HttpAuthRepository(protectedApi)
const userRepository = new HttpUserRepository(protectedApi)
const startSessionUseCase = new StartSessionUseCase(
  userRepository,
  localUserData,
)
const workoutSessionRepository = new HttpWorkoutSessionRepository(protectedApi)
const profileRepository = new HttpProfileRepository(protectedApi)
const syncPendingWorkoutSessionsUseCase = new SyncPendingWorkoutSessionsUseCase(
  workoutSessionRepository,
  userRepository,
  profileRepository,
)
export const authController = new AuthController(
  isAppleSignInAvailable,
  new ChangePasswordUseCase(authRepository),
  new ForgotPasswordUseCase(authRepository),
  new ResetPasswordUseCase(authRepository),
  new SignInUseCase(authRepository, startSessionUseCase),
  new SignOutUseCase(
    authRepository,
    syncPendingWorkoutSessionsUseCase,
    localUserData,
  ),
  new SignUpUseCase(authRepository, startSessionUseCase),
  new SocialSignInUseCase(authRepository, startSessionUseCase),
)

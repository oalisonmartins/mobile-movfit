import type {
  ChangePasswordInput,
  ChangePasswordOutput,
  ForgotPasswordInput,
  ResetPasswordInput,
  SignInInput,
  SignUpInput,
  Tokens,
} from "@/shared/contracts/inputs/auth"
import type { SocialCredential } from "@/shared/contracts/social-sign-in"
import type { SocialProvider } from "@/shared/types/social-sign-in"

export interface AuthRepository {
  changePassword(input: ChangePasswordInput): Promise<ChangePasswordOutput>
  forgotPassword(input: ForgotPasswordInput): Promise<void>
  resetPassword(input: ResetPasswordInput): Promise<void>
  signIn(input: SignInInput): Promise<Tokens>
  signUp(input: SignUpInput): Promise<Tokens>
  socialSignIn(credential: SocialCredential): Promise<Tokens>
  signOut(tokens: Tokens): Promise<void>
  getSocialCredential(
    provider: SocialProvider,
  ): Promise<SocialCredential | null>
}

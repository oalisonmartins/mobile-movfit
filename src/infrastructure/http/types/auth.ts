export interface SignUpInput {
  name: string
  email: string
  password: string
}

export interface SignInInput {
  email: string
  password: string
}

export interface ForgotPasswordInput {
  email: string
}

export interface ResetPasswordInput {
  token: string
  newPassword: string
}

export interface ChangePasswordInput {
  currentPassword?: string
  newPassword: string
}

export interface Tokens {
  accessToken: string
  refreshToken: string
}

export type ChangePasswordOutput = Tokens

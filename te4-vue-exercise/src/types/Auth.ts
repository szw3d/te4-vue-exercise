export interface AuthUser {
  id: string
  email: string
  twoFactorEnabled: boolean
}

export interface AuthResponse {
  user?: AuthUser
  requiresTwoFactor: boolean
}

export interface TwoFactorSetup {
  qrCode: string
  secret: string
}

import type { AuthResponse, AuthUser, TwoFactorSetup } from '../types/Auth'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api/projects'
const AUTH_URL = API_URL.replace(/\/projects\/?$/, '/auth')

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${AUTH_URL}${path}`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  })

  if (!response.ok) {
    const data = await response.json().catch(() => null)
    throw new Error(data?.message ?? 'Det gick inte att kommunicera med autentiseringen.')
  }

  if (response.status === 204) return undefined as T
  return response.json() as Promise<T>
}

export function register(email: string, password: string): Promise<AuthResponse> {
  return request<AuthResponse>('/register', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
}

export function login(email: string, password: string): Promise<AuthResponse> {
  return request<AuthResponse>('/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
}

export function verifyTwoFactor(token: string): Promise<AuthResponse> {
  return request<AuthResponse>('/verify-2fa', {
    method: 'POST',
    body: JSON.stringify({ token }),
  })
}

export function getCurrentUser(): Promise<AuthUser | null> {
  return request<{ user: AuthUser }>('/me')
    .then(response => response.user)
    .catch(error => {
      if (error instanceof Error && error.message === 'Du måste vara inloggad.') return null
      throw error
    })
}

export function setupTwoFactor(): Promise<TwoFactorSetup> {
  return request<TwoFactorSetup>('/setup-2fa', { method: 'POST' })
}

export function enableTwoFactor(token: string): Promise<AuthUser> {
  return request<{ user: AuthUser }>('/enable-2fa', {
    method: 'POST',
    body: JSON.stringify({ token }),
  }).then(response => response.user)
}

export function logout(): Promise<void> {
  return request<void>('/logout', { method: 'POST' })
}

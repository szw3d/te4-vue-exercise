<script setup lang="ts">
import { ref } from 'vue'
import type { AuthUser } from '../types/Auth'
import { login, register, verifyTwoFactor } from '../services/authApi'

defineProps<{
  isDark?: boolean
}>()

const emit = defineEmits<{
  authenticated: [user: AuthUser]
}>()

const mode = ref<'login' | 'register'>('login')
const email = ref('')
const password = ref('')
const token = ref('')
const requiresTwoFactor = ref(false)
const isLoading = ref(false)
const errorMessage = ref('')

async function submitCredentials(): Promise<void> {
  errorMessage.value = ''
  isLoading.value = true

  try {
    const response = mode.value === 'login'
      ? await login(email.value, password.value)
      : await register(email.value, password.value)

    if (response.requiresTwoFactor) {
      requiresTwoFactor.value = true
      return
    }

    if (response.user) emit('authenticated', response.user)
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Inloggningen misslyckades.'
  } finally {
    isLoading.value = false
  }
}

async function submitToken(): Promise<void> {
  errorMessage.value = ''
  isLoading.value = true

  try {
    const response = await verifyTwoFactor(token.value)
    if (response.user) emit('authenticated', response.user)
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Verifieringen misslyckades.'
  } finally {
    isLoading.value = false
  }
}

function changeMode(nextMode: 'login' | 'register'): void {
  mode.value = nextMode
  errorMessage.value = ''
}
</script>

<template>
  <main
    class="grid min-h-screen place-items-center px-4 py-10 sm:px-6"
    :class="isDark ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-950'"
  >
    <section
      class="w-full max-w-md rounded-[2rem] border p-6 shadow-2xl sm:p-8"
      :class="isDark ? 'border-white/10 bg-slate-900' : 'border-white bg-white'"
    >
      <p class="text-xs font-black uppercase tracking-[0.18em] text-teal-600">Projektpanel</p>
      <h1 class="mt-3 text-3xl font-black">Säker inloggning</h1>
      <p class="mt-3 text-sm leading-6" :class="isDark ? 'text-slate-400' : 'text-slate-500'">
        Logga in för att hantera dina projekt och skydda ditt konto med tvåstegsverifiering.
      </p>

      <div v-if="!requiresTwoFactor" class="mt-8">
        <div class="grid grid-cols-2 rounded-xl p-1" :class="isDark ? 'bg-slate-950' : 'bg-slate-100'">
          <button
            type="button"
            class="rounded-lg px-3 py-2 text-sm font-bold"
            :class="mode === 'login' ? 'bg-teal-500 text-white' : 'text-slate-500'"
            @click="changeMode('login')"
          >
            Logga in
          </button>
          <button
            type="button"
            class="rounded-lg px-3 py-2 text-sm font-bold"
            :class="mode === 'register' ? 'bg-teal-500 text-white' : 'text-slate-500'"
            @click="changeMode('register')"
          >
            Skapa konto
          </button>
        </div>

        <form class="mt-6 grid gap-4" @submit.prevent="submitCredentials">
          <label class="grid gap-2 text-sm font-bold" for="auth-email">
            E-postadress
            <input
              id="auth-email"
              v-model="email"
              class="h-12 rounded-xl border px-4 outline-none focus:border-teal-400 focus:ring-4 focus:ring-teal-400/15"
              :class="isDark ? 'border-white/10 bg-slate-950 text-white' : 'border-slate-200 bg-white'"
              type="email"
              autocomplete="email"
              required
            />
          </label>

          <label class="grid gap-2 text-sm font-bold" for="auth-password">
            Lösenord
            <input
              id="auth-password"
              v-model="password"
              class="h-12 rounded-xl border px-4 outline-none focus:border-teal-400 focus:ring-4 focus:ring-teal-400/15"
              :class="isDark ? 'border-white/10 bg-slate-950 text-white' : 'border-slate-200 bg-white'"
              type="password"
              autocomplete="current-password"
              minlength="8"
              required
            />
          </label>

          <button
            type="submit"
            class="mt-2 h-12 rounded-xl bg-teal-500 px-5 text-sm font-black text-white transition hover:bg-teal-400 disabled:cursor-wait disabled:opacity-60"
            :disabled="isLoading"
          >
            {{ isLoading ? 'Bearbetar...' : mode === 'login' ? 'Logga in' : 'Skapa konto' }}
          </button>
        </form>
      </div>

      <form v-else class="mt-8 grid gap-4" @submit.prevent="submitToken">
        <div class="rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm leading-6 text-teal-900">
          Öppna din autentiseringsapp och ange den sexsiffriga koden för att slutföra inloggningen.
        </div>
        <label class="grid gap-2 text-sm font-bold" for="login-token">
          Verifieringskod
          <input
            id="login-token"
            v-model="token"
            class="h-12 rounded-xl border px-4 text-center text-lg tracking-[0.35em] outline-none focus:border-teal-400 focus:ring-4 focus:ring-teal-400/15"
            :class="isDark ? 'border-white/10 bg-slate-950 text-white' : 'border-slate-200 bg-white'"
            inputmode="numeric"
            pattern="[0-9]{6}"
            maxlength="6"
            autocomplete="one-time-code"
            required
          />
        </label>
        <button
          type="submit"
          class="h-12 rounded-xl bg-teal-500 px-5 text-sm font-black text-white transition hover:bg-teal-400 disabled:cursor-wait disabled:opacity-60"
          :disabled="isLoading"
        >
          {{ isLoading ? 'Verifierar...' : 'Verifiera och fortsätt' }}
        </button>
      </form>

      <p v-if="errorMessage" class="mt-5 rounded-xl bg-rose-50 p-4 text-sm font-semibold text-rose-700" role="alert">
        {{ errorMessage }}
      </p>
    </section>
  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { AuthUser } from '../types/Auth'
import { enableTwoFactor, setupTwoFactor } from '../services/authApi'

defineProps<{
  isDark?: boolean
  user: AuthUser
}>()

const emit = defineEmits<{
  enabled: [user: AuthUser]
}>()

const qrCode = ref('')
const secret = ref('')
const token = ref('')
const errorMessage = ref('')
const isLoading = ref(false)

async function createQrCode(): Promise<void> {
  errorMessage.value = ''
  isLoading.value = true

  try {
    const setup = await setupTwoFactor()
    qrCode.value = setup.qrCode
    secret.value = setup.secret
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'QR-koden kunde inte skapas.'
  } finally {
    isLoading.value = false
  }
}

async function activate(): Promise<void> {
  errorMessage.value = ''
  isLoading.value = true

  try {
    const user = await enableTwoFactor(token.value)
    emit('enabled', user)
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Tvåstegsverifiering kunde inte aktiveras.'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <section
    v-if="!user.twoFactorEnabled"
    class="rounded-[1.5rem] border p-5 sm:p-6"
    :class="isDark ? 'border-white/10 bg-slate-950/55 text-white' : 'border-white/80 bg-white/85 text-slate-950'"
  >
    <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p class="text-xs font-black uppercase tracking-[0.14em] text-teal-600">Kontosäkerhet</p>
        <h2 class="mt-2 text-xl font-black">Aktivera tvåstegsverifiering</h2>
        <p class="mt-2 max-w-2xl text-sm leading-6" :class="isDark ? 'text-slate-400' : 'text-slate-500'">
          Skydda inloggningen med en kod från Google Authenticator, Microsoft Authenticator eller en annan TOTP-app.
        </p>
      </div>
      <button
        v-if="!qrCode"
        type="button"
        class="rounded-xl bg-teal-500 px-4 py-3 text-sm font-black text-white transition hover:bg-teal-400 disabled:opacity-60"
        :disabled="isLoading"
        @click="createQrCode"
      >
        {{ isLoading ? 'Skapar...' : 'Visa QR-kod' }}
      </button>
    </div>

    <div v-if="qrCode" class="mt-6 grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center">
      <img :src="qrCode" alt="QR-kod för tvåstegsverifiering" class="size-48 rounded-xl border bg-white p-2" />
      <form class="grid gap-4" @submit.prevent="activate">
        <p class="text-sm leading-6" :class="isDark ? 'text-slate-300' : 'text-slate-600'">
          Skanna QR-koden och ange sedan den aktuella koden från appen. Du kan också använda den manuella nyckeln:
          <code class="break-all font-mono text-xs">{{ secret }}</code>
        </p>
        <label class="grid gap-2 text-sm font-bold" for="setup-token">
          Verifieringskod
          <input
            id="setup-token"
            v-model="token"
            class="h-12 rounded-xl border px-4 text-center text-lg tracking-[0.35em] outline-none focus:border-teal-400 focus:ring-4 focus:ring-teal-400/15"
            :class="isDark ? 'border-white/10 bg-slate-900 text-white' : 'border-slate-200 bg-white'"
            inputmode="numeric"
            pattern="[0-9]{6}"
            maxlength="6"
            autocomplete="one-time-code"
            required
          />
        </label>
        <button
          type="submit"
          class="h-12 rounded-xl bg-slate-950 px-5 text-sm font-black text-white transition hover:bg-slate-800 disabled:opacity-60 dark:bg-white dark:text-slate-950"
          :disabled="isLoading"
        >
          {{ isLoading ? 'Aktiverar...' : 'Aktivera tvåstegsverifiering' }}
        </button>
      </form>
    </div>

    <p v-if="errorMessage" class="mt-5 rounded-xl bg-rose-50 p-4 text-sm font-semibold text-rose-700" role="alert">
      {{ errorMessage }}
    </p>
  </section>

  <section v-else class="rounded-[1.5rem] border border-emerald-200 bg-emerald-50 p-5 text-sm font-bold text-emerald-800">
    Tvåstegsverifiering är aktiverad för ditt konto.
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { NewProject, ProjectStatus } from '../types/Project'

defineProps<{
  isDark?: boolean
}>()

const emit = defineEmits<{
  submit: [project: NewProject]
}>()

const title = ref('')
const description = ref('')
const status = ref<ProjectStatus>('planned')
const errorMessage = ref('')

function submitForm(): void {
  const cleanTitle = title.value.trim()

  if (cleanTitle.length < 3) {
    errorMessage.value = 'Titeln måste innehålla minst tre tecken.'
    return
  }

  emit('submit', {
    title: cleanTitle,
    description: description.value.trim(),
    status: status.value,
  })

  title.value = ''
  description.value = ''
  status.value = 'planned'
  errorMessage.value = ''
}

function clearError(): void {
  errorMessage.value = ''
}
</script>

<template>
  <form class="grid gap-4 lg:grid-cols-[1fr_1.3fr_220px_auto]" @submit.prevent="submitForm">
    <div>
      <label class="mb-2 block text-xs font-black uppercase tracking-[0.14em]" for="title">
        Titel
      </label>
      <input
        id="title"
        v-model="title"
        class="h-12 w-full rounded-xl border px-4 text-sm outline-none transition focus:border-teal-400 focus:ring-4 focus:ring-teal-400/15"
        :class="isDark ? 'border-white/10 bg-slate-950/60 text-white placeholder:text-slate-500' : 'border-slate-200 bg-white text-slate-950 placeholder:text-slate-400'"
        type="text"
        placeholder="t.ex. Vue-portfölj"
      />
    </div>

    <div>
      <label class="mb-2 block text-xs font-black uppercase tracking-[0.14em]" for="description">
        Beskrivning
      </label>
      <textarea
        id="description"
        v-model="description"
        class="min-h-12 w-full resize-none rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-teal-400 focus:ring-4 focus:ring-teal-400/15"
        :class="isDark ? 'border-white/10 bg-slate-950/60 text-white placeholder:text-slate-500' : 'border-slate-200 bg-white text-slate-950 placeholder:text-slate-400'"
        placeholder="Kort beskrivning av projektet"
      ></textarea>
    </div>

    <div>
      <label class="mb-2 block text-xs font-black uppercase tracking-[0.14em]" for="status">
        Status
      </label>
      <select
        id="status"
        v-model="status"
        class="h-12 w-full rounded-xl border px-4 text-sm font-bold outline-none transition focus:border-teal-400 focus:ring-4 focus:ring-teal-400/15"
        :class="isDark ? 'border-white/10 bg-slate-950/60 text-white' : 'border-slate-200 bg-white text-slate-950'"
      >
        <option value="planned">Planerat</option>
        <option value="active">Pågår</option>
        <option value="done">Klart</option>
      </select>
    </div>

    <div class="flex items-end">
      <button
        type="submit"
        class="h-12 w-full rounded-xl bg-teal-500 px-5 text-sm font-black text-white shadow-lg shadow-teal-500/25 transition hover:-translate-y-0.5 hover:bg-teal-400 lg:w-auto"
      >
        Lägg till
      </button>
    </div>

    <div
      v-if="errorMessage"
      class="flex items-center gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-800 lg:col-span-4"
      role="alert"
    >
      <strong class="grid size-8 place-items-center rounded-lg bg-rose-100 text-sm">!</strong>
      <span class="min-w-0 flex-1 text-sm font-semibold">{{ errorMessage }}</span>
      <button
        type="button"
        class="grid size-8 place-items-center rounded-lg text-lg font-bold transition hover:bg-rose-100"
        aria-label="Stäng felmeddelandet"
        @click="clearError"
      >
        x
      </button>
    </div>
  </form>
</template>

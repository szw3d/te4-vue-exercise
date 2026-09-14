<script setup lang="ts">
import type { Project, ProjectStatus } from '../types/Project'

const props = defineProps<{
  project: Project
  isDark?: boolean
}>()

const emit = defineEmits<{
  remove: [id: string]
  'update-status': [id: string, status: ProjectStatus]
}>()

const statusLabels: Record<ProjectStatus, string> = {
  planned: 'Planerat',
  active: 'Pågår',
  done: 'Klart',
}

const statusClasses: Record<ProjectStatus, string> = {
  planned: 'bg-amber-100 text-amber-800 ring-amber-200',
  active: 'bg-blue-100 text-blue-800 ring-blue-200',
  done: 'bg-emerald-100 text-emerald-800 ring-emerald-200',
}

function updateStatus(event: Event): void {
  const target = event.target as HTMLSelectElement
  emit('update-status', props.project.id, target.value as ProjectStatus)
}

function removeProject(): void {
  emit('remove', props.project.id)
}
</script>

<template>
  <article
    class="group flex min-h-80 min-w-0 flex-col rounded-[1.5rem] border p-5 transition duration-300 hover:-translate-y-1"
    :class="isDark
      ? 'border-white/10 bg-slate-950/55 shadow-2xl shadow-black/20 hover:border-teal-300/40'
      : 'border-white/80 bg-white/85 shadow-xl shadow-slate-200/70 hover:border-teal-200'"
  >
    <div class="mb-5 flex items-start justify-between gap-3">
      <div
        class="grid size-12 place-items-center rounded-2xl text-lg font-black transition group-hover:-rotate-3 group-hover:scale-105"
        :class="isDark ? 'bg-teal-400/10 text-teal-200' : 'bg-teal-50 text-teal-700'"
      >
        #
      </div>

      <span
        class="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-black ring-1"
        :class="statusClasses[project.status]"
      >
        <span class="size-2 rounded-full bg-current"></span>
        {{ statusLabels[project.status] }}
      </span>
    </div>

    <div class="flex-1">
      <h2
        class="text-xl font-black leading-snug transition group-hover:text-teal-500"
        :class="isDark ? 'text-white' : 'text-slate-950'"
      >
        {{ project.title }}
      </h2>

      <p class="mt-3 line-clamp-4 text-sm leading-6" :class="isDark ? 'text-slate-400' : 'text-slate-600'">
        {{ project.description || 'Ingen beskrivning.' }}
      </p>
    </div>

    <div class="mt-6">
      <label
        class="mb-2 block text-xs font-black uppercase tracking-[0.14em]"
        :for="`status-${project.id}`"
        :class="isDark ? 'text-slate-500' : 'text-slate-400'"
      >
        Projektstatus
      </label>

      <select
        :id="`status-${project.id}`"
        :value="project.status"
        class="h-11 w-full rounded-xl border px-3 text-sm font-bold outline-none transition focus:border-teal-400 focus:ring-4 focus:ring-teal-400/15"
        :class="isDark ? 'border-white/10 bg-slate-900 text-white' : 'border-slate-200 bg-slate-50 text-slate-800'"
        @change="updateStatus"
      >
        <option value="planned">Planerat</option>
        <option value="active">Pågår</option>
        <option value="done">Klart</option>
      </select>
    </div>

    <div
      class="mt-5 flex items-center justify-between gap-3 border-t pt-4"
      :class="isDark ? 'border-white/10' : 'border-slate-100'"
    >
      <span class="font-mono text-xs font-bold" :class="isDark ? 'text-slate-500' : 'text-slate-400'">
        #{{ project.id.slice(0, 6) }}
      </span>

      <button
        type="button"
        class="rounded-xl px-3 py-2 text-sm font-black transition hover:bg-rose-50 hover:text-rose-600"
        :class="isDark ? 'text-slate-400 hover:bg-rose-500/10 hover:text-rose-300' : 'text-slate-500'"
        aria-label="Ta bort projektet"
        @click="removeProject"
      >
        Ta bort
      </button>
    </div>
  </article>
</template>

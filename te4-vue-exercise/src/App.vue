<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import AuthPanel from './components/AuthPanel.vue'
import type { NewProject, Project, ProjectStatus } from './types/Project'
import type { AuthUser } from './types/Auth'
import ProjectForm from './components/ProjectForm.vue'
import ProjectCard from './components/ProjectCard.vue'
import ProjectFilter from './components/ProjectFilter.vue'
import ProjectSummary from './components/ProjectSummary.vue'
import TwoFactorSetup from './components/TwoFactorSetup.vue'
import { getCurrentUser, logout } from './services/authApi'
import {
  createProject,
  deleteProject,
  getProjects,
  updateProjectStatus,
} from './services/projectApi.ts'

type FilterValue = 'all' | ProjectStatus
type ThemeMode = 'light' | 'dark'
type BackgroundMode = 'clean' | 'aurora' | 'sunset'

const projects = ref<Project[]>([])
const user = ref<AuthUser | null>(null)
const selectedFilter = ref<FilterValue>('all')
const themeMode = ref<ThemeMode>('light')
const backgroundMode = ref<BackgroundMode>('aurora')
const isLoading = ref(true)
const errorMessage = ref('')
const backgroundOptions: { value: BackgroundMode; label: string }[] = [
  { value: 'clean', label: 'Rent' },
  { value: 'aurora', label: 'Aurora' },
  { value: 'sunset', label: 'Solnedgång' },
]

const isDark = computed(() => themeMode.value === 'dark')

const pageClasses = computed(() => {
  const base = [
    'min-h-screen px-4 pb-12 text-slate-950 transition-colors duration-300 sm:px-6 lg:px-8',
    isDark.value ? 'text-slate-100' : 'text-slate-950',
  ]

  const backgrounds: Record<BackgroundMode, string> = {
    clean: isDark.value
      ? 'bg-slate-950'
      : 'bg-white',
    aurora: isDark.value
      ? 'bg-[radial-gradient(circle_at_top_left,rgba(20,184,166,0.20),transparent_30%),radial-gradient(circle_at_top_right,rgba(99,102,241,0.22),transparent_32%),linear-gradient(135deg,#020617,#111827)]'
      : 'bg-[radial-gradient(circle_at_top_left,rgba(20,184,166,0.16),transparent_32%),radial-gradient(circle_at_top_right,rgba(244,114,182,0.18),transparent_30%),linear-gradient(135deg,#f8fafc,#eef2ff)]',
    sunset: isDark.value
      ? 'bg-[radial-gradient(circle_at_15%_15%,rgba(249,115,22,0.20),transparent_30%),radial-gradient(circle_at_85%_10%,rgba(236,72,153,0.18),transparent_28%),linear-gradient(135deg,#111827,#1f2937)]'
      : 'bg-[radial-gradient(circle_at_15%_15%,rgba(251,146,60,0.20),transparent_30%),radial-gradient(circle_at_85%_10%,rgba(236,72,153,0.14),transparent_28%),linear-gradient(135deg,#fff7ed,#fdf2f8)]',
  }

  return [...base, backgrounds[backgroundMode.value]]
})

const panelClass = computed(() =>
  isDark.value
    ? 'border-white/10 bg-white/8 text-slate-100 shadow-2xl shadow-black/25 backdrop-blur'
    : 'border-white/70 bg-white/80 text-slate-950 shadow-xl shadow-slate-200/70 backdrop-blur'
)

const filteredProjects = computed(() => {
  if (selectedFilter.value === 'all') return projects.value
  return projects.value.filter(project => project.status === selectedFilter.value)
})

const completedCount = computed(() => {
  return projects.value.filter(project => project.status === 'done').length
})

async function loadProjectList(): Promise<void> {
  isLoading.value = true
  errorMessage.value = ''

  try {
    projects.value = await getProjects()
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Det gick inte att hämta projekten.'
  } finally {
    isLoading.value = false
  }
}

async function addProject(input: NewProject): Promise<void> {
  errorMessage.value = ''

  try {
    const project = await createProject(input)
    projects.value = [project, ...projects.value]
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Det gick inte att lägga till projektet.'
  }
}

async function removeProject(id: string): Promise<void> {
  const confirmed = window.confirm('Vill du verkligen ta bort projektet?')
  if (!confirmed) return

  errorMessage.value = ''

  try {
    await deleteProject(id)
    projects.value = projects.value.filter(project => project.id !== id)
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Det gick inte att ta bort projektet.'
  }
}

async function updateStatus(id: string, status: ProjectStatus): Promise<void> {
  const previousProjects = [...projects.value]
  const project = projects.value.find(project => project.id === id)
  if (!project) return

  project.status = status
  errorMessage.value = ''

  try {
    const updatedProject = await updateProjectStatus(id, status)
    projects.value = projects.value.map(project =>
      project.id === id ? updatedProject : project,
    )
  } catch (error) {
    projects.value = previousProjects
    errorMessage.value = error instanceof Error ? error.message : 'Det gick inte att ändra statusen.'
  }
}

async function handleAuthenticated(authenticatedUser: AuthUser): Promise<void> {
  user.value = authenticatedUser
  await loadProjectList()
}

async function handleLogout(): Promise<void> {
  await logout()
  user.value = null
  projects.value = []
}

function handleTwoFactorEnabled(updatedUser: AuthUser): void {
  user.value = updatedUser
}

onMounted(async () => {
  try {
    user.value = await getCurrentUser()
    if (user.value) await loadProjectList()
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Det gick inte att kontrollera sessionen.'
  } finally {
    if (!user.value) isLoading.value = false
  }
})
</script>

<template>
  <AuthPanel v-if="!user" :is-dark="isDark" @authenticated="handleAuthenticated" />

  <main v-else :class="pageClasses">
    <div class="mx-auto flex w-full max-w-7xl flex-col gap-6 pt-8 sm:pt-12">
      <header
        class="grid gap-6 rounded-[2rem] border p-6 sm:p-8 lg:grid-cols-[1fr_auto]"
        :class="panelClass"
      >
        <div class="max-w-3xl">
          <span
            class="mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-[0.18em]"
            :class="isDark ? 'border-white/10 bg-white/10 text-teal-200' : 'border-teal-200 bg-teal-50 text-teal-700'"
          >
            Projektöversikt
          </span>

          <h1 class="text-4xl font-black leading-tight tracking-tight sm:text-6xl">
            Projektpanel
          </h1>

          <p
            class="mt-4 max-w-2xl text-base leading-7 sm:text-lg"
            :class="isDark ? 'text-slate-300' : 'text-slate-600'"
          >
            Hantera din lista, filtrera efter status och ändra snabbt appens utseende.
          </p>
          <div class="mt-6 flex flex-wrap items-center gap-3 text-sm">
            <span :class="isDark ? 'text-slate-300' : 'text-slate-600'">{{ user.email }}</span>
            <button
              type="button"
              class="rounded-xl border px-3 py-2 font-bold transition hover:border-teal-400 hover:text-teal-500"
              :class="isDark ? 'border-white/10 text-slate-300' : 'border-slate-200 text-slate-600'"
              @click="handleLogout"
            >
              Logga ut
            </button>
          </div>
        </div>

        <aside
          class="grid min-w-0 gap-4 rounded-2xl border p-4 sm:min-w-80"
          :class="isDark ? 'border-white/10 bg-slate-950/35' : 'border-slate-200 bg-white/75'"
          aria-label="Utseendeinställningar"
        >
          <div>
            <p class="text-sm font-bold">Tema</p>
            <div
              class="mt-3 grid grid-cols-2 rounded-xl p-1"
              :class="isDark ? 'bg-slate-950/70' : 'bg-slate-100'"
            >
              <button
                type="button"
                class="rounded-lg px-3 py-2 text-sm font-bold transition"
                :class="themeMode === 'light' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-400 hover:text-slate-100'"
                @click="themeMode = 'light'"
              >
                Ljust
              </button>
              <button
                type="button"
                class="rounded-lg px-3 py-2 text-sm font-bold transition"
                :class="themeMode === 'dark' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-500 hover:text-slate-900'"
                @click="themeMode = 'dark'"
              >
                Mörkt
              </button>
            </div>
          </div>

          <div>
            <p class="text-sm font-bold">Bakgrund</p>
            <div class="mt-3 grid grid-cols-3 gap-2">
              <button
                v-for="option in backgroundOptions"
                :key="option.value"
                type="button"
                class="rounded-xl border px-3 py-2 text-xs font-bold transition"
                :class="backgroundMode === option.value
                  ? 'border-teal-400 bg-teal-500 text-white shadow-lg shadow-teal-500/20'
                  : isDark
                    ? 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-teal-200 hover:text-teal-700'"
                @click="backgroundMode = option.value"
              >
                {{ option.label }}
              </button>
            </div>
          </div>
        </aside>
      </header>

      <TwoFactorSetup
        :user="user"
        :is-dark="isDark"
        @enabled="handleTwoFactorEnabled"
      />

      <section class="rounded-[1.5rem] border p-5 sm:p-6" :class="panelClass">
        <div class="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 class="text-xl font-black">Nytt projekt</h2>
            <p class="text-sm" :class="isDark ? 'text-slate-400' : 'text-slate-500'">
              Lägg till en uppgift i översikten och välj dess första status.
            </p>
          </div>
          <span
            class="w-fit rounded-full px-3 py-1 text-xs font-bold"
            :class="isDark ? 'bg-white/10 text-slate-300' : 'bg-slate-100 text-slate-600'"
          >
            {{ projects.length }} i databasen
          </span>
        </div>

        <ProjectForm :is-dark="isDark" @submit="addProject" />
      </section>

      <div
        v-if="errorMessage"
        class="rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm font-bold text-rose-700"
      >
        {{ errorMessage }}
      </div>

      <section class="grid gap-4 lg:grid-cols-[1fr_auto]">
        <ProjectSummary
          :total="projects.length"
          :completed="completedCount"
          :is-dark="isDark"
        />

        <div
          class="flex min-h-24 items-center rounded-[1.5rem] border p-5"
          :class="panelClass"
        >
          <ProjectFilter v-model="selectedFilter" :is-dark="isDark" />
        </div>
      </section>

      <section
        v-if="isLoading"
        class="rounded-[1.5rem] border p-10 text-center sm:p-16"
        :class="isDark ? 'border-white/10 bg-white/5 text-slate-300' : 'border-white/80 bg-white/70 text-slate-600'"
      >
        <p class="text-lg font-black">Laddar projekt...</p>
      </section>

      <section
        v-else-if="filteredProjects.length === 0"
        class="rounded-[1.5rem] border border-dashed p-10 text-center sm:p-16"
        :class="isDark ? 'border-white/15 bg-white/5' : 'border-slate-300 bg-white/70'"
      >
        <p class="text-5xl font-black" :class="isDark ? 'text-teal-200' : 'text-teal-600'">
          0
        </p>
        <h2 class="mt-3 text-2xl font-black">Inga projekt</h2>
        <p class="mx-auto mt-2 max-w-md" :class="isDark ? 'text-slate-400' : 'text-slate-500'">
          Inga projekt hittades för det valda filtret.
        </p>
        <button
          v-if="selectedFilter !== 'all'"
          type="button"
          class="mt-6 rounded-xl bg-teal-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-teal-500/20 transition hover:bg-teal-400"
          @click="selectedFilter = 'all'"
        >
          Visa alla
        </button>
      </section>

      <section
        v-else
        class="grid gap-5 pb-8 md:grid-cols-2 xl:grid-cols-3"
        aria-label="Projektlista"
      >
        <ProjectCard
          v-for="project in filteredProjects"
          :key="project.id"
          :project="project"
          :is-dark="isDark"
          @remove="removeProject"
          @update-status="updateStatus"
        />
      </section>
    </div>
  </main>
</template>

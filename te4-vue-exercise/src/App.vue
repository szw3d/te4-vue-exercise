<script setup lang="ts">
import { computed, ref } from 'vue'
import type { NewProject, Project, ProjectStatus } from './types/Project'
import ProjectForm from './components/ProjectForm.vue'
import ProjectCard from './components/ProjectCard.vue'
import ProjectFilter from './components/ProjectFilter.vue'
import ProjectSummary from './components/ProjectSummary.vue'

import { watch } from 'vue'
import { loadProjects, saveProjects } from './services/projectStorage.ts'




type FilterValue = 'all' | ProjectStatus


const selectedFilter = ref<FilterValue>('all')

const filteredProjects = computed(() => {
  if (selectedFilter.value === 'all') return projects.value
  return projects.value.filter(
    project => project.status === selectedFilter.value
  )
})

function addProject(input: NewProject): void {
  const project: Project = {
    id: crypto.randomUUID(),
    ...input,
    createdAt: new Date().toISOString()
  }
  projects.value.push(project)
}

function removeProject(id: string): void {
  const confirmed = window.confirm('Vill du verkligen ta bort projekt?')
  if (!confirmed) return
  projects.value = projects.value.filter(project => project.id !== id)
}

function updateStatus(id: string, status: ProjectStatus): void {
  const project = projects.value.find(project => project.id === id)
  if (project) {
    project.status = status
  }
}

const completedCount = computed(() => {
  return projects.value.filter(project => project.status === 'done').length
})


const projects = ref<Project[]>(loadProjects())

watch(
  projects,
  value => saveProjects(value),
  { deep: true }
)

</script>


<template>
  <main class="page">
    <div class="content">
      <!-- HEADER -->
      <header class="page-header">
        <div>
          <span class="eyebrow">PROJECT MANAGER</span>
          <h1>Mina projekt</h1>
          <p class="subtitle">
            Organisera uppgifter, följ framstegen och ha full kontroll över allt.
          </p>
        </div>

        <div class="header-decoration">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </header>

      <!-- FORM -->
      <section class="form-section">
        <div class="section-label">
          <div class="label-icon">＋</div>
          <div>
            <strong>Skapa ny projekt</strong>
            <span>Skapa en till ny projekt till din projektlista.</span>
          </div>
        </div>

        <ProjectForm @submit="addProject" />
      </section>

      <!-- FILTER -->
      <section class="toolbar">
        <div class="toolbar-title">
          <span class="dot"></span>
          <strong>Dina projekt</strong>
          <span class="project-count">{{ projects.length }}</span>
        </div>

        <ProjectFilter v-model="selectedFilter" />
      </section>

      <!-- SUMMARY -->
      <ProjectSummary
        :total="projects.length"
        :completed="completedCount"
      />

      <!-- EMPTY STATE -->
      <div
        v-if="filteredProjects.length === 0"
        class="empty-state"
      >
        <div class="empty-icon">◌</div>

        <h2>Inga projekt</h2>

        <p>
          Inga projekt som matchar det valda filtret hittades.
        </p>

        <button
          v-if="selectedFilter !== 'all'"
          class="reset-filter"
          @click="selectedFilter = 'all'"
        >
          Visa alla
        </button>
      </div>

      <!-- PROJECTS -->
      <section
        v-else
        class="project-grid"
        aria-label="Projektlista"
      >
        <ProjectCard
          v-for="project in filteredProjects"
          :key="project.id"
          :project="project"
          @remove="removeProject"
          @update-status="updateStatus"
        />
      </section>
    </div>
  </main>
</template>

<style scoped>
/* =========================================
   GLOBAL
========================================= */

:global(*) {
  box-sizing: border-box;
}

:global(html) {
  min-height: 100%;
}

:global(body) {
  margin: 0;
  min-height: 100vh;

  font-family:
    Inter,
    ui-sans-serif,
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;

  background:
    radial-gradient(
      circle at 10% 0%,
      rgba(99, 102, 241, 0.08),
      transparent 30%
    ),
    radial-gradient(
      circle at 90% 20%,
      rgba(124, 58, 237, 0.07),
      transparent 25%
    ),
    #f6f7fb;

  color: #172033;
}

:global(button),
:global(input),
:global(select),
:global(textarea) {
  font: inherit;
}

/* =========================================
   PAGE
========================================= */

.page {
  min-height: 100vh;
  padding: 0 24px 80px;
}

.content {
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
}

/* =========================================
   HEADER
========================================= */

.page-header {
  position: relative;

  min-height: 250px;
  padding: 58px 0 45px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  overflow: hidden;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  margin-bottom: 16px;

  color: #6366f1;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.14em;
}

.eyebrow::before {
  content: "";

  width: 24px;
  height: 3px;

  border-radius: 99px;
  background: linear-gradient(
    90deg,
    #6366f1,
    #8b5cf6
  );
}

h1 {
  margin: 0;

  color: #111827;

  font-size: clamp(2.5rem, 6vw, 4.2rem);
  line-height: 0.95;
  font-weight: 850;
  letter-spacing: -0.06em;
}

.subtitle {
  max-width: 570px;
  margin: 20px 0 0;

  color: #667085;

  font-size: 1rem;
  line-height: 1.7;
}

/* decorative circles */

.header-decoration {
  position: relative;

  width: 190px;
  height: 190px;

  flex-shrink: 0;
}

.header-decoration::before,
.header-decoration::after {
  content: "";

  position: absolute;

  border-radius: 50%;
}

.header-decoration::before {
  inset: 15px;

  border: 1px solid rgba(99, 102, 241, 0.15);
}

.header-decoration::after {
  inset: 40px;

  background:
    linear-gradient(
      135deg,
      rgba(99, 102, 241, 0.16),
      rgba(124, 58, 237, 0.05)
    );
}

.header-decoration span {
  position: absolute;

  width: 8px;
  height: 8px;

  border-radius: 50%;
  background: #6366f1;
}

.header-decoration span:nth-child(1) {
  top: 18px;
  right: 35px;
}

.header-decoration span:nth-child(2) {
  bottom: 28px;
  left: 28px;

  background: #8b5cf6;
}

.header-decoration span:nth-child(3) {
  top: 50%;
  right: 5px;

  width: 5px;
  height: 5px;

  background: #a78bfa;
}

/* =========================================
   FORM SECTION
========================================= */

.form-section {
  margin-bottom: 30px;
  padding: 26px;

  background: rgba(255, 255, 255, 0.85);
  border: 1px solid #e7e9f0;
  border-radius: 24px;

  box-shadow:
    0 12px 40px rgba(15, 23, 42, 0.06);

  backdrop-filter: blur(12px);
}

.section-label {
  display: flex;
  align-items: center;
  gap: 13px;

  margin-bottom: 22px;
}

.label-icon {
  width: 38px;
  height: 38px;

  display: grid;
  place-items: center;

  border-radius: 11px;

  background: #eef2ff;
  color: #6366f1;

  font-size: 1.4rem;
  font-weight: 500;
}

.section-label strong {
  display: block;
  width: 100px;
  color: #1f2937;
  font-size: 0.95rem;
}

.section-label span {
  display: block;

  margin-top: 3px;

  color: #98a2b3;
  font-size: 0.78rem;
}

/* =========================================
   PROJECT FORM
========================================= */

:deep(.project-form) {
  width: 100%;

  margin: 15px;
  padding: 0;

  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;

  gap: 14px;

  background: transparent;
  border: 0;
  box-shadow: none;
}

:deep(.project-form:hover) {
  transform: none;
  box-shadow: none;
}

:deep(input),
:deep(select),
:deep(textarea) {
  width: 100%;

  padding: 12px 14px;
  margin-bottom: 20px;
  margin-top: 5px;
  border: 1px solid #dfe3eb;
  border-radius: 11px;

  background: #f8f9fc;
  color: #172033;

  outline: none;

  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    background 0.2s ease;
}

:deep(input:focus),
:deep(select:focus),
:deep(textarea:focus) {
  background: #ffffff;

  border-color: #818cf8;

  box-shadow:
    0 0 0 4px rgba(99, 102, 241, 0.1);
}

:deep(button) {
  padding: 12px 20px;


  border: none;
  border-radius: 11px;

  background:
    linear-gradient(
      135deg,
      #6366f1,
      #7c3aed
    );

  color: white;

  font-weight: 700;

  cursor: pointer;

  box-shadow:
    0 7px 18px rgba(99, 102, 241, 0.22);

  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    filter 0.2s ease;
}

:deep(button:hover) {
  transform: translateY(-2px);

  filter: brightness(1.04);

  box-shadow:
    0 11px 25px rgba(99, 102, 241, 0.3);
}

:deep(button:active) {
  transform: scale(0.98);
}



/* =========================================
   TOOLBAR
========================================= */

.toolbar {
  min-height: 62px;

  margin-bottom: 18px;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.toolbar-title {
  display: flex;
  align-items: center;
  gap: 10px;

  color: #1f2937;
}

.dot {
  width: 10px;
  height: 10px;

  border-radius: 50% 50% 50% 50% / 50% 50% 50% 50% ;

  background: #6366f1;

  box-shadow:
    0 0 0 5px rgba(99, 102, 241, 0.1);
}

.project-count {
  min-width: 26px;
  height: 26px;

  display: grid;
  place-items: center;

  padding: 0 7px;

  border-radius: 8px;

  background: #eef2ff;
  color: #6366f1;

  font-size: 0.75rem;
  font-weight: 800;
}

/* =========================================
   FILTER
========================================= */

:deep(.project-filter) {
  width: auto;

  margin: 0;
  padding: 0;

  display: flex;
  align-items: center;
  gap: 10px;

  background: transparent;
  border: 0;
  box-shadow: none;
}

:deep(.project-filter select) {
  width: auto;
  min-width: 170px;

  padding: 10px 13px;

  background: #ffffff;
}

/* =========================================
   SUMMARY
========================================= */

:deep(.project-summary) {
  width: 100%;

  margin: 0 0 30px;
  padding: 27px 30px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  gap: 25px;

  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 22px;

  background:
    radial-gradient(
      circle at 90% 0%,
      rgba(255, 255, 255, 0.18),
      transparent 30%
    ),
    linear-gradient(
      135deg,
      #4f46e5,
      #7c3aed
    );

  color: white;

  box-shadow:
    0 18px 45px rgba(79, 70, 229, 0.2);
}

:deep(.project-summary:hover) {
  transform: translateY(-2px);

  box-shadow:
    0 22px 50px rgba(79, 70, 229, 0.26);
}

/* =========================================
   PROJECT GRID
========================================= */

.project-grid {
  width: 100%;

  display: grid;

  grid-template-columns:
    repeat(3, minmax(0, 1fr));

  gap: 20px;

  padding: 0 0 30px;
}

/* =========================================
   PROJECT CARD
========================================= */

:deep(.project-card) {
  position: relative;

  min-width: 0;

  padding: 24px;

  display: flex;
  flex-direction: column;
  gap: 14px;

  overflow: hidden;

  background: #ffffff;

  border: 1px solid #e7e9f0;
  border-radius: 20px;

  box-shadow:
    0 7px 25px rgba(15, 23, 42, 0.05);

  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;
}

:deep(.project-card::before) {
  content: "";

  position: absolute;

  top: 0;
  left: 0;

  width: 100%;
  height: 3px;

  background:
    linear-gradient(
      90deg,
      #6366f1,
      #8b5cf6
    );

  opacity: 0;

  transition: opacity 0.25s ease;
}

:deep(.project-card:hover) {
  transform: translateY(-5px);

  border-color: #d5d7ff;

  box-shadow:
    0 18px 40px rgba(15, 23, 42, 0.1);
}

:deep(.project-card:hover::before) {
  opacity: 1;
}

/* =========================================
   EMPTY STATE
========================================= */

.empty-state {
  width: 100%;

  margin-top: 5px;
  padding: 70px 30px;

  display: flex;
  flex-direction: column;
  align-items: center;

  text-align: center;

  background: #ffffff;

  border: 1px dashed #d9deea;
  border-radius: 22px;

  box-shadow:
    0 8px 25px rgba(15, 23, 42, 0.04);
}

.empty-icon {
  width: 64px;
  height: 64px;

  display: grid;
  place-items: center;

  margin-bottom: 18px;

  border-radius: 18px;

  background: #f0f1ff;
  color: #6366f1;

  font-size: 2rem;
}

.empty-state h2 {
  margin: 0;

  color: #1f2937;

  font-size: 1.3rem;
}

.empty-state p {
  max-width: 420px;

  margin: 9px 0 22px;

  color: #98a2b3;

  line-height: 1.6;
}

.reset-filter {
  padding: 10px 16px;

  border: 0;
  border-radius: 10px;

  background: #eef2ff;
  color: #4f46e5;

  font-weight: 700;

  cursor: pointer;
}

/* =========================================
   DARK MODE
========================================= */

@media (prefers-color-scheme: dark) {
  :global(body) {
    background:
      radial-gradient(
        circle at 10% 0%,
        rgba(99, 102, 241, 0.12),
        transparent 30%
      ),
      #0b1020;

    color: #e5e7eb;
  }

  h1 {
    color: #f8fafc;
  }

  .subtitle {
    color: #8f9bb0;
  }

  .form-section,
  :deep(.project-card),
  .empty-state {
    background: #151b2d;
    border-color: #293247;

    box-shadow:
      0 12px 35px rgba(0, 0, 0, 0.25);
  }

  .section-label strong,
  .toolbar-title,
  .empty-state h2 {
    color: #f3f4f6;
  }

  .section-label span {
    color: #7d899f;
  }

  .label-icon {
    background: #202650;
    color: #818cf8;
  }

  :deep(input),
  :deep(select),
  :deep(textarea) {
    background: #0f1525;
    border-color: #30394f;
    color: #f3f4f6;
  }

  :deep(input:focus),
  :deep(select:focus),
  :deep(textarea:focus) {
    background: #111827;
    border-color: #818cf8;
  }

  :deep(.project-filter select) {
    background: #151b2d;
  }

  .project-count {
    background: #202650;
    color: #a5b4fc;
  }

  .empty-state p {
    color: #7d899f;
  }

  .empty-icon {
    background: #202650;
    color: #818cf8;
  }

  .empty-state {
    color: #9ca3af;
  }

  .reset-filter {
    background: #202650;
    color: #a5b4fc;
  }

  :deep(.project-card:hover) {
    border-color: #4c4aa5;
  }
}

/* =========================================
   TABLET
========================================= */

@media (max-width: 950px) {
  .project-grid {
    grid-template-columns:
      repeat(2, minmax(0, 1fr));
  }

  .header-decoration {
    opacity: 0.7;
    transform: scale(0.8);
  }
}

/* =========================================
   MOBILE
========================================= */

@media (max-width: 700px) {
  .page {
    padding: 0 15px 50px;
  }

  .dot {
    height: 10px;
    width: 10px;
    border-radius: 50% 50% 50% 50% / 50% 50% 50% 50%;
  }

  .page-header {
    min-height: auto;

    padding: 35px 0 30px;
  }

  h1 {
    font-size: 2.6rem;
  }

  .subtitle {
    margin-top: 16px;

    font-size: 0.92rem;
  }

  .header-decoration {
    display: none;
  }

  .form-section {
    padding: 20px;

    border-radius: 20px;
  }

  .toolbar {
    align-items: flex-start;
    flex-direction: column;

    gap: 15px;
  }

  :deep(.project-filter) {
    width: 100%;
  }

  :deep(.project-filter select) {
    width: 100%;
  }

  :deep(.project-summary) {
    padding: 22px;

    flex-direction: column;
    align-items: stretch;

    gap: 15px;

    border-radius: 20px;
  }

  .project-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  :deep(.project-card) {
    padding: 21px;
  }

  .empty-state {
    padding: 55px 20px;
  }
}
</style>
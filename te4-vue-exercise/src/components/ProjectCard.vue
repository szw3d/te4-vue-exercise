<script setup lang="ts">
import type { Project, ProjectStatus } from '../types/Project'

const { project } = defineProps<{ project: Project }>()

const emit = defineEmits<{
  remove: [id: string]
  'update-status': [id: string, status: ProjectStatus]
}>()

function updateStatus(event: Event): void {
  const target = event.target as HTMLSelectElement
  emit('update-status', project.id, target.value as ProjectStatus)
}

function removeProject(): void {
  emit('remove', project.id)
}

const statusLabels: Record<ProjectStatus, string> = {
  planned: 'Planerad',
  active: 'Pågående',
  done: 'Avslutad'
}
</script>

<template>
  <article class="project-card">
    <div class="card-top">
      <div class="project-icon">
        <span>✦</span>
      </div>

      <span
        :class="[
          'status',
          `status-${project.status}`
        ]"
      >
        <span class="status-dot"></span>
        {{ statusLabels[project.status] }}
      </span>
    </div>

    <!-- CONTENT -->
    <div class="card-content">
      <h2>{{ project.title }}</h2>

      <p class="description">
        {{ project.description || 'Ingen beskrivning.' }}
      </p>
    </div>

    <!-- STATUS -->
    <div class="status-control">
      <label :for="`status-${project.id}`">
        <span>PROJEKT STATUS</span>
      </label>

      <div class="select-wrapper">
        <select
          :id="`status-${project.id}`"
          :value="project.status"
          @change="updateStatus"
        >
          <option value="planned">Planerad</option>
          <option value="active">Pågående</option>
          <option value="done">Avslutad</option>
        </select>

        <span class="select-arrow">⌄</span>
      </div>
    </div>

    <!-- FOOTER -->
    <div class="card-footer">
      <span class="project-id">
        #{{ project.id.slice(0, 6) }}
      </span>

      <button
        type="button"
        class="delete-button"
        aria-label="Ta bort projekt"
        @click="removeProject"
      >
        <span class="delete-icon">×</span>
        Ta bort
      </button>
    </div>
  </article>
</template>

<style scoped>
/* =========================================
   CARD
========================================= */

.project-card {
  position: relative;

  min-width: 0;
  min-height: 350px;

  padding: 24px;

  display: flex;
  flex-direction: column;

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

/* gradient line */

.project-card::before {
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

  transform: scaleX(0);
  transform-origin: left;

  transition: transform 0.3s ease;
}

.project-card:hover {
  transform: translateY(-6px);

  border-color: #d5d7ff;

  box-shadow:
    0 20px 45px rgba(15, 23, 42, 0.1);
}

.project-card:hover::before {
  transform: scaleX(1);
}

/* =========================================
   TOP
========================================= */

.card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;

  gap: 12px;

  margin-bottom: 22px;
}

.project-icon {
  width: 42px;
  height: 42px;

  display: grid;
  place-items: center;

  border-radius: 13px;

  background:
    linear-gradient(
      135deg,
      #eef2ff,
      #f5f3ff
    );

  color: #6366f1;

  font-size: 1.15rem;

  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.project-card:hover .project-icon {
  transform: rotate(-5deg) scale(1.05);

  box-shadow:
    0 8px 20px rgba(99, 102, 241, 0.12);
}

/* =========================================
   STATUS BADGE
========================================= */

.status {
  display: inline-flex;
  align-items: center;
  gap: 7px;

  padding: 7px 11px;

  border-radius: 999px;

  font-size: 0.72rem;
  font-weight: 750;

  white-space: nowrap;
}

.status-dot {
  width: 6px;
  height: 6px;

  border-radius: 50%;

  background: currentColor;
}

.status-planned {
  color: #a16207;
  background: #fef9c3;
}

.status-active {
  color: #2563eb;
  background: #dbeafe;
}

.status-done {
  color: #15803d;
  background: #dcfce7;
}

/* =========================================
   CONTENT
========================================= */

.card-content {
  flex: 1;
}

h2 {
  margin: 0 0 10px;

  color: #111827;

  font-size: 1.3rem;
  line-height: 1.25;
  font-weight: 800;

  letter-spacing: -0.025em;

  transition: color 0.2s ease;
}

.project-card:hover h2 {
  color: #4f46e5;
}

.description {
  display: -webkit-box;

  min-height: 52px;
  margin: 0;

  overflow: hidden;

  color: #667085;

  font-size: 0.9rem;
  line-height: 1.65;

  -webkit-box-orient: vertical;

}

/* =========================================
   STATUS CONTROL
========================================= */

.status-control {
  margin-top: 25px;
}

label {
  display: block;

  margin-bottom: 8px;

  color: #98a2b3;

  font-size: 0.68rem;
  font-weight: 800;

  letter-spacing: 0.08em;
}

.select-wrapper {
  position: relative;
}

select {
  width: 100%;

  appearance: none;

  padding: 11px 40px 11px 13px;

  border: 1px solid #e1e4eb;
  border-radius: 11px;

  background: #f8f9fc;

  color: #344054;

  font-size: 0.88rem;
  font-weight: 600;

  cursor: pointer;

  outline: none;

  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    box-shadow 0.2s ease;
}

select:hover {
  border-color: #a5b4fc;
  background: #ffffff;
}

select:focus-visible {
  border-color: #6366f1;

  box-shadow:
    0 0 0 4px rgba(99, 102, 241, 0.1);
}

.select-arrow {
  position: absolute;

  top: 50%;
  right: 13px;

  transform: translateY(-55%);

  pointer-events: none;

  color: #667085;

  font-size: 1.15rem;
}

/* =========================================
   FOOTER
========================================= */

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;

  gap: 15px;

  margin-top: 20px;
  padding-top: 17px;

  border-top: 1px solid #eef0f4;
}

.project-id {
  color: #98a2b3;

  font-family:
    ui-monospace,
    SFMono-Regular,
    Menlo,
    Monaco,
    Consolas,
    monospace;

  font-size: 0.7rem;
  font-weight: 600;
}

/* =========================================
   DELETE BUTTON
========================================= */

.delete-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  gap: 7px;

  padding: 8px 11px;

  border: 1px solid transparent;
  border-radius: 9px;

  background: transparent;

  color: #98a2b3;

  font-size: 0.78rem;
  font-weight: 700;

  cursor: pointer;

  box-shadow: none;

  transition:
    color 0.2s ease,
    background-color 0.2s ease,
    border-color 0.2s ease,
    transform 0.2s ease;
}

.delete-icon {
  width: 18px;
  height: 18px;

  display: grid;
  place-items: center;

  border-radius: 6px;

  background: #f2f4f7;

  color: #667085;

  font-size: 1rem;
  line-height: 1;
}

.delete-button:hover {
  transform: none;

  background: #fff1f2;

  border-color: #ffe4e6;

  color: #e11d48;

  box-shadow: none;
}

.delete-button:hover .delete-icon {
  background: #ffe4e6;
  color: #e11d48;
}

.delete-button:active {
  transform: scale(0.97);
}

.delete-button:focus-visible {
  outline: 3px solid rgba(225, 29, 72, 0.18);
  outline-offset: 2px;
}

/* =========================================
   FOCUS
========================================= */

.project-card:focus-within {
  outline: 3px solid rgba(99, 102, 241, 0.2);
  outline-offset: 3px;
}

/* =========================================
   DARK MODE
========================================= */

@media (prefers-color-scheme: dark) {
  .project-card {
    background: #151b2d;
    border-color: #293247;

    box-shadow:
      0 10px 30px rgba(0, 0, 0, 0.25);
  }

  .project-card:hover {
    background: #181f33;
    border-color: #4c4aa5;

    box-shadow:
      0 20px 45px rgba(0, 0, 0, 0.4);
  }

  .project-icon {
    background:
      linear-gradient(
        135deg,
        #202650,
        #27234d
      );

    color: #a5b4fc;
  }

  h2 {
    color: #f8fafc;
  }

  .project-card:hover h2 {
    color: #818cf8;
  }

  .description {
    color: #9ca3af;
  }

  label {
    color: #7d899f;
  }

  select {
    background: #0f1525;
    border-color: #30394f;
    color: #f3f4f6;
  }

  select:hover {
    background: #111827;
    border-color: #6366f1;
  }

  .select-arrow {
    color: #8f9bb0;
  }

  .card-footer {
    border-color: #293247;
  }

  .project-id {
    color: #667085;
  }

  .delete-button {
    color: #7d899f;
  }

  .delete-icon {
    background: #202638;
    color: #9ca3af;
  }

  .delete-button:hover {
    background: rgba(225, 29, 72, 0.1);
    border-color: rgba(225, 29, 72, 0.15);
    color: #fb7185;
  }

  .delete-button:hover .delete-icon {
    background: rgba(225, 29, 72, 0.15);
    color: #fb7185;
  }

  .status-planned {
    color: #fde68a;
    background: rgba(234, 179, 8, 0.15);
  }

  .status-active {
    color: #93c5fd;
    background: rgba(59, 130, 246, 0.15);
  }

  .status-done {
    color: #86efac;
    background: rgba(34, 197, 94, 0.15);
  }
}

/* =========================================
   MOBILE
========================================= */

@media (max-width: 600px) {
  .project-card {
    min-height: 330px;

    padding: 20px;

    border-radius: 18px;
  }

  .card-top {
    margin-bottom: 19px;
  }

  .project-icon {
    width: 38px;
    height: 38px;
  }

  h2 {
    font-size: 1.18rem;
  }

  .description {
    font-size: 0.86rem;
  }

  .status {
    padding: 6px 9px;

    font-size: 0.68rem;
  }

  .card-footer {
    margin-top: 17px;
  }
}
</style>
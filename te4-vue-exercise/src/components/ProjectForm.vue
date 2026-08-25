<script setup lang="ts">

import { ref } from 'vue'
import type { NewProject, ProjectStatus } from '../types/Project'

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
        errorMessage.value = "Titeln måste innehålla minst tre tecken."
        return
    }

    emit('submit', {
        title: cleanTitle,
        description: description.value.trim(),
        status: status.value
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

    <form @submit.prevent="submitForm">
        <div>
            <label for="title">Titel:</label>
            <input id="title" v-model="title" type="text" />
        </div>
        <div>
            <label for="description">Beskrivning:</label>
            <textarea id="description" v-model="description"></textarea>
        </div>
        <div>
            <label for="status">Status:</label>
            <select id="status" v-model="status">
                <option value="planned">Planerad</option>
                <option value="in-progress">Pågående</option>
                <option value="completed">Avslutad</option>
            </select>
        </div>

<div
      v-if="errorMessage"
      class="error-message"
      role="alert"
    >
      <div class="error-icon">
        !
      </div>

      <div class="error-content">
        <strong>Något gick fel</strong>
        <span>{{ errorMessage }}</span>
      </div>

      <button
        type="button"
        class="error-close"
        aria-label="Stäng felmeddelandet"
        @click="clearError"
      >
        ×
      </button>
    </div>

        <button type="submit">Spara</button>
    </form>

</template>

<style scoped>
.error-message {
  width: 100%;

  display: flex;
  align-items: center;

  gap: 13px;

  padding: 14px 16px;

  border: 1px solid #fecdd3;
  border-radius: 13px;

  background: #fff1f2;

  animation: error-in 0.25s ease;
}

.error-icon {
  width: 34px;
  height: 34px;

  flex-shrink: 0;

  display: grid;
  place-items: center;

  border-radius: 10px;

  background: #ffe4e6;

  color: #e11d48;

  font-size: 0.9rem;
  font-weight: 900;
}

.error-content {
  min-width: 0;

  display: flex;
  flex-direction: column;

  gap: 3px;
}

.error-content strong {
  color: #881337;

  font-size: 0.82rem;
  font-weight: 800;
}

.error-content span {
  color: #be123c;

  font-size: 0.78rem;
  line-height: 1.4;
}

.error-close {
  width: 30px;
  height: 30px;

  flex-shrink: 0;

  margin-left: auto;
  padding: 0;

  display: grid;
  place-items: center;

  border: none;
  border-radius: 8px;

  background: transparent;

  color: #be123c;

  font-size: 1.2rem;
  font-weight: 500;

  cursor: pointer;

  box-shadow: none;

  transition:
    background-color 0.2s ease,
    transform 0.2s ease;
}

.error-close:hover {
  transform: none;

  background: #ffe4e6;

  box-shadow: none;
}

@keyframes error-in {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
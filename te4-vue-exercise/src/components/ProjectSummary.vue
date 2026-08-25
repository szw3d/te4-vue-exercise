<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  total: number
  completed: number
}>()

const completedPercentage = computed(() => {
  if (props.total === 0) return 0

  return Math.round((props.completed / props.total) * 100)
})
</script>

<template>
  <div aria-live="polite">
    <p>Totalt: {{ total }}</p>
    <p>Klara: {{ completed }}</p>
    <p>Klart: {{ completedPercentage }}%</p>
  </div>
</template>

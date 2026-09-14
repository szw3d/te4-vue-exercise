<script setup lang="ts">
import type { ProjectStatus } from '../types/Project'

type FilterValue = 'all' | ProjectStatus

defineProps<{
  modelValue: FilterValue
  isDark?: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: FilterValue]
}>()
</script>

<template>
  <div class="w-full min-w-64">
    <label
      class="mb-2 block text-xs font-black uppercase tracking-[0.14em]"
      for="project-filter"
      :class="isDark ? 'text-slate-500' : 'text-slate-400'"
    >
      Filter
    </label>

    <select
      id="project-filter"
      class="h-12 w-full rounded-xl border px-4 text-sm font-bold outline-none transition focus:border-teal-400 focus:ring-4 focus:ring-teal-400/15"
      :class="isDark ? 'border-white/10 bg-slate-950/60 text-white' : 'border-slate-200 bg-white text-slate-950'"
      :value="modelValue"
      @change="emit(
        'update:modelValue',
        ($event.target as HTMLSelectElement).value as FilterValue,
      )"
    >
      <option value="all">Alla</option>
      <option value="planned">Planerade</option>
      <option value="active">Pågår</option>
      <option value="done">Klart</option>
    </select>
  </div>
</template>

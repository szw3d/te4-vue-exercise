<script setup lang="ts">
import type { ProjectStatus } from '../types/Project'

type FilterValue = 'all' | ProjectStatus

defineProps<{ modelValue: FilterValue }>()
const emit = defineEmits<{
    'update:modelValue': [value: FilterValue]
}>()
</script>

<template>
    <label for="project-filter">Filtrera projekt</label>
    <select
        id="project-filter"
        :value="modelValue"
        @change="emit(
            'update:modelValue',
            ($event.target as HTMLSelectElement).value as FilterValue
        )"
    >
    
        <option value="all">Alla</option>
        <option value="planned">Planerade</option>
        <option value="in-progress">Pågående</option>
        <option value="completed">Avslutade</option>
    </select>
</template>
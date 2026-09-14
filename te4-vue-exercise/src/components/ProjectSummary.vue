<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  total: number
  completed: number
  isDark?: boolean
}>()

const completedPercentage = computed(() => {
  if (props.total === 0) return 0
  return Math.round((props.completed / props.total) * 100)
})
</script>

<template>
  <div
    class="grid gap-4 rounded-[1.5rem] border p-5 sm:grid-cols-3 sm:p-6"
    :class="isDark
      ? 'border-white/10 bg-white/8 text-white shadow-2xl shadow-black/20'
      : 'border-white/80 bg-white/85 text-slate-950 shadow-xl shadow-slate-200/70'"
    aria-live="polite"
  >
    <div>
      <p class="text-xs font-black uppercase tracking-[0.14em]" :class="isDark ? 'text-slate-500' : 'text-slate-400'">
        Totalt
      </p>
      <p class="mt-2 text-3xl font-black">{{ total }}</p>
    </div>

    <div>
      <p class="text-xs font-black uppercase tracking-[0.14em]" :class="isDark ? 'text-slate-500' : 'text-slate-400'">
        Klara
      </p>
      <p class="mt-2 text-3xl font-black text-emerald-500">{{ completed }}</p>
    </div>

    <div>
      <p class="text-xs font-black uppercase tracking-[0.14em]" :class="isDark ? 'text-slate-500' : 'text-slate-400'">
        Framsteg
      </p>
      <div class="mt-3 flex items-center gap-3">
        <div class="h-3 flex-1 overflow-hidden rounded-full" :class="isDark ? 'bg-slate-800' : 'bg-slate-100'">
          <div
            class="h-full rounded-full bg-gradient-to-r from-teal-400 to-emerald-500 transition-all"
            :style="{ width: `${completedPercentage}%` }"
          ></div>
        </div>
        <strong class="text-sm">{{ completedPercentage }}%</strong>
      </div>
    </div>
  </div>
</template>

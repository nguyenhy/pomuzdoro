import { ref, computed, onUnmounted } from 'vue'
import type { Phase } from '../data/playlists'

export function useTimer(phases: Phase[]) {
  const phaseIndex = ref(0)
  const elapsed = ref(0) // seconds elapsed in current phase
  let interval: ReturnType<typeof setInterval> | null = null

  const currentPhase = computed(() => phases[phaseIndex.value])
  const phaseTotalSeconds = computed(() => currentPhase.value.durationMin * 60)
  const remaining = computed(() => phaseTotalSeconds.value - elapsed.value)

  const formattedRemaining = computed(() => {
    const s = Math.max(0, remaining.value)
    const m = Math.floor(s / 60).toString().padStart(2, '0')
    const sec = (s % 60).toString().padStart(2, '0')
    return `${m}:${sec}`
  })

  const totalElapsed = computed(() => {
    const priorMinutes = phases
      .slice(0, phaseIndex.value)
      .reduce((sum, p) => sum + p.durationMin, 0)
    return priorMinutes * 60 + elapsed.value
  })

  const formattedElapsed = computed(() => {
    const s = totalElapsed.value
    const h = Math.floor(s / 3600).toString().padStart(2, '0')
    const m = Math.floor((s % 3600) / 60).toString().padStart(2, '0')
    const sec = (s % 60).toString().padStart(2, '0')
    return `${h}:${m}:${sec}`
  })

  function start() {
    interval = setInterval(() => {
      elapsed.value++
      if (elapsed.value >= phaseTotalSeconds.value) {
        if (phaseIndex.value < phases.length - 1) {
          phaseIndex.value++
          elapsed.value = 0
        } else {
          stop()
        }
      }
    }, 1000)
  }

  function stop() {
    if (interval) {
      clearInterval(interval)
      interval = null
    }
  }

  function reset() {
    stop()
    phaseIndex.value = 0
    elapsed.value = 0
  }

  onUnmounted(stop)

  return {
    currentPhase,
    phaseIndex,
    formattedRemaining,
    formattedElapsed,
    start,
    stop,
    reset,
  }
}

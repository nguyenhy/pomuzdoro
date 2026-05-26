import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Playlist } from '../data/playlists'
import type { AmbientSoundId } from '../data/playlists'

export type Step = 1 | 2 | 3

export const useSessionStore = defineStore('session', () => {
  // wizard step
  const step = ref<Step>(1)

  // step 1 selections
  const selectedPlaylist = ref<Playlist | null>(null)
  const selectedDuration = ref<number>(25)

  // step 2 — ambient config
  const musicEnabled = ref(true)
  const ambientEnabled = ref(false)
  const selectedSounds = ref<Set<AmbientSoundId>>(new Set())
  const musicVolume = ref(60)
  const ambientVolume = ref(35)

  // step 3 — active session
  const sessionStarted = ref(false)

  const canProceedToStep2 = computed(() => selectedPlaylist.value !== null)

  function goToStep(s: Step) {
    step.value = s
  }

  function selectPlaylist(p: Playlist) {
    selectedPlaylist.value = p
    if (!p.durations.includes(selectedDuration.value)) {
      selectedDuration.value = p.durations[0]
    }
  }

  function toggleSound(id: AmbientSoundId) {
    if (selectedSounds.value.has(id)) {
      selectedSounds.value.delete(id)
    } else {
      selectedSounds.value.add(id)
    }
  }

  function startSession() {
    sessionStarted.value = true
    step.value = 3
  }

  function endSession() {
    sessionStarted.value = false
    step.value = 1
    selectedPlaylist.value = null
  }

  return {
    step,
    selectedPlaylist,
    selectedDuration,
    musicEnabled,
    ambientEnabled,
    selectedSounds,
    musicVolume,
    ambientVolume,
    sessionStarted,
    canProceedToStep2,
    goToStep,
    selectPlaylist,
    toggleSound,
    startSession,
    endSession,
  }
})

<template>
  <div class="flex flex-col gap-6">
    <!-- phase indicator -->
    <div class="flex gap-2">
      <span
        v-for="(phase, i) in phases"
        :key="i"
        :class="[
          'text-xs px-3 py-1 rounded-full transition-all',
          i === timer.phaseIndex.value
            ? 'bg-violet-600 text-white'
            : i < timer.phaseIndex.value
            ? 'bg-slate-700 text-slate-400'
            : 'bg-slate-800 text-slate-500',
        ]"
      >
        {{ phase.label }}
      </span>
    </div>

    <!-- youtube embed -->
    <div class="rounded-2xl overflow-hidden bg-slate-900 aspect-video">
      <div id="yt-player" class="w-full h-full"></div>
    </div>

    <!-- session info -->
    <div>
      <p class="text-white font-semibold text-lg">{{ store.selectedPlaylist?.name }}</p>
      <p class="text-slate-400 text-sm mt-1">
        {{ currentPhaseLabel }} · {{ ambientLabel }}
      </p>
    </div>

    <!-- timer -->
    <div class="text-center">
      <p class="text-5xl font-mono font-light text-white tracking-widest">
        {{ timer.formattedElapsed.value }}
      </p>
      <p class="text-slate-500 text-sm mt-2">{{ timer.currentPhase.value?.label }}</p>
    </div>

    <!-- volume controls -->
    <div class="flex flex-col gap-3">
      <div class="flex items-center gap-4">
        <span class="text-slate-300 text-sm w-16">music</span>
        <input
          type="range" min="0" max="100"
          :value="store.musicVolume"
          @input="onMusicVolume"
          class="flex-1 accent-violet-500"
        />
        <span class="text-slate-400 text-sm w-10 text-right">{{ store.musicVolume }}%</span>
      </div>
      <div v-if="store.ambientEnabled" class="flex items-center gap-4">
        <span class="text-slate-300 text-sm w-16">ambient</span>
        <input
          type="range" min="0" max="100"
          :value="store.ambientVolume"
          @input="onAmbientVolume"
          class="flex-1 accent-violet-500"
        />
        <span class="text-slate-400 text-sm w-10 text-right">{{ store.ambientVolume }}%</span>
      </div>
    </div>

    <!-- end button -->
    <button
      @click="handleEnd"
      class="mt-2 px-6 py-3 rounded-xl border border-slate-600 text-slate-300 hover:border-red-500 hover:text-red-400 transition-all text-sm font-medium"
    >
      ■ end session
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, watch } from 'vue'
import { useSessionStore } from '../stores/session'
import { useTimer } from '../composables/useTimer'
import { useYouTube } from '../composables/useYouTube'
import { useAmbient } from '../composables/useAmbient'

const store = useSessionStore()

const phases = computed(() =>
  store.selectedPlaylist!.phases[store.selectedDuration]
)

const timer = useTimer(phases.value)
const youtube = useYouTube('yt-player')
const ambient = useAmbient()

const currentPhaseLabel = computed(() => timer.currentPhase.value?.label ?? '')
const ambientLabel = computed(() => {
  if (!store.ambientEnabled || store.selectedSounds.size === 0) return 'no ambient'
  return [...store.selectedSounds].join(' + ')
})

onMounted(async () => {
  const videoId = phases.value[0].videoId
  await youtube.init(videoId, store.musicVolume)
  timer.start()

  if (store.ambientEnabled && store.selectedSounds.size > 0) {
    ambient.play(store.selectedSounds, store.ambientVolume)
  }
})

// swap video when phase changes
watch(timer.phaseIndex, (newIndex) => {
  const videoId = phases.value[newIndex].videoId
  youtube.player.value?.loadVideoById(videoId)
})

function onMusicVolume(e: Event) {
  const vol = Number((e.target as HTMLInputElement).value)
  store.musicVolume = vol
  youtube.setVolume(vol)
}

function onAmbientVolume(e: Event) {
  const vol = Number((e.target as HTMLInputElement).value)
  store.ambientVolume = vol
  ambient.setVolume(vol)
}

function handleEnd() {
  timer.stop()
  ambient.stop()
  youtube.destroy()
  store.endSession()
}

onUnmounted(() => {
  ambient.destroy()
})
</script>

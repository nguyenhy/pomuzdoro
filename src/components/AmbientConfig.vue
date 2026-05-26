<template>
  <div class="flex flex-col gap-6">
    <div>
      <h2 class="text-xl font-semibold text-white">ambient sound</h2>
      <p class="text-slate-400 text-sm mt-1">layer sounds beneath your music</p>
    </div>

    <!-- layer toggles -->
    <div class="flex flex-col gap-3">
      <div class="flex items-center justify-between px-4 py-3 rounded-xl bg-slate-900 border border-slate-700">
        <span class="text-white text-sm">music layer</span>
        <button @click="store.musicEnabled = !store.musicEnabled" :class="toggleClass(store.musicEnabled)">
          {{ store.musicEnabled ? 'ON' : 'off' }}
        </button>
      </div>
      <div class="flex items-center justify-between px-4 py-3 rounded-xl bg-slate-900 border border-slate-700">
        <span class="text-white text-sm">ambient layer</span>
        <button @click="store.ambientEnabled = !store.ambientEnabled" :class="toggleClass(store.ambientEnabled)">
          {{ store.ambientEnabled ? 'ON' : 'off' }}
        </button>
      </div>
    </div>

    <!-- sound selection -->
    <div v-if="store.ambientEnabled" class="flex flex-col gap-3">
      <p class="text-slate-400 text-sm">sounds</p>
      <div class="grid grid-cols-2 gap-2">
        <button
          v-for="sound in AMBIENT_SOUNDS"
          :key="sound.id"
          @click="store.toggleSound(sound.id)"
          :class="[
            'px-4 py-3 rounded-xl border text-sm font-medium transition-all',
            store.selectedSounds.has(sound.id)
              ? 'border-violet-500 bg-violet-950 text-white'
              : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500',
          ]"
        >
          {{ sound.label }}
        </button>
      </div>
    </div>

    <!-- volume mix -->
    <div class="flex flex-col gap-4">
      <p class="text-slate-400 text-sm">volume mix</p>
      <div class="flex items-center gap-4">
        <span class="text-slate-300 text-sm w-16">music</span>
        <input
          type="range" min="0" max="100"
          v-model.number="store.musicVolume"
          class="flex-1 accent-violet-500"
        />
        <span class="text-slate-400 text-sm w-10 text-right">{{ store.musicVolume }}%</span>
      </div>
      <div class="flex items-center gap-4" v-if="store.ambientEnabled">
        <span class="text-slate-300 text-sm w-16">ambient</span>
        <input
          type="range" min="0" max="100"
          v-model.number="store.ambientVolume"
          class="flex-1 accent-violet-500"
        />
        <span class="text-slate-400 text-sm w-10 text-right">{{ store.ambientVolume }}%</span>
      </div>
    </div>

    <p class="text-slate-500 text-xs">* both layers play at the same time</p>

    <!-- nav -->
    <div class="flex justify-between mt-2">
      <button
        @click="store.goToStep(1)"
        class="px-4 py-2 rounded-lg text-slate-400 hover:text-white transition-colors text-sm"
      >
        ← back
      </button>
      <button
        @click="store.startSession()"
        class="px-6 py-3 rounded-xl bg-violet-600 text-white font-medium hover:bg-violet-500 transition-all"
      >
        start session →
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useSessionStore } from '../stores/session'
import { AMBIENT_SOUNDS } from '../data/playlists'

const store = useSessionStore()

function toggleClass(active: boolean) {
  return [
    'text-xs font-bold px-3 py-1 rounded-full transition-all',
    active ? 'bg-violet-600 text-white' : 'bg-slate-700 text-slate-400',
  ]
}
</script>

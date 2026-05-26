<template>
  <div class="flex flex-col gap-6">
    <!-- header -->
    <div>
      <h2 class="text-xl font-semibold text-white">session music</h2>
      <p class="text-slate-400 text-sm mt-1">pick a playlist and duration</p>
    </div>

    <!-- duration selector -->
    <div class="flex gap-3">
      <button
        v-for="d in availableDurations"
        :key="d"
        @click="store.selectedDuration = d"
        :class="[
          'px-4 py-2 rounded-lg text-sm font-medium transition-all',
          store.selectedDuration === d
            ? 'bg-violet-600 text-white'
            : 'bg-slate-800 text-slate-300 hover:bg-slate-700',
        ]"
      >
        {{ d }} min
      </button>
    </div>

    <!-- playlist list -->
    <div class="flex flex-col gap-2">
      <button
        v-for="p in PLAYLISTS"
        :key="p.id"
        @click="store.selectPlaylist(p)"
        :class="[
          'flex items-center justify-between px-4 py-3 rounded-xl border transition-all text-left',
          store.selectedPlaylist?.id === p.id
            ? 'border-violet-500 bg-violet-950'
            : 'border-slate-700 bg-slate-900 hover:border-slate-500',
        ]"
      >
        <span class="text-white font-medium">{{ p.name }}</span>
        <span class="text-slate-400 text-sm">{{ store.selectedDuration }} min</span>
      </button>
    </div>

    <p class="text-slate-500 text-xs">* preview plays inside — no youtube redirect</p>

    <!-- next button -->
    <button
      @click="store.goToStep(2)"
      :disabled="!store.canProceedToStep2"
      class="mt-2 self-end px-6 py-3 rounded-xl bg-violet-600 text-white font-medium hover:bg-violet-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
    >
      next →
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useSessionStore } from '../stores/session'
import { PLAYLISTS } from '../data/playlists'

const store = useSessionStore()

const availableDurations = computed(() =>
  store.selectedPlaylist
    ? store.selectedPlaylist.durations
    : [25, 50, 90]
)
</script>

<template>
  <div class="min-h-screen bg-[#0f0f1a] flex flex-col">
    <!-- navbar -->
    <nav class="flex items-center justify-between px-6 py-4 border-b border-slate-800">
      <div class="flex items-center gap-3">
        <span class="text-white font-semibold tracking-tight">pomuzdoro</span>
        <div class="flex gap-1.5">
          <span
            v-for="s in 3"
            :key="s"
            :class="[
              'w-2 h-2 rounded-full transition-all',
              s === store.step ? 'bg-violet-500' : 'bg-slate-700',
            ]"
          />
        </div>
      </div>
      <div class="flex gap-2">
        <button class="text-slate-400 hover:text-white text-sm px-3 py-1.5 transition-colors">sign up</button>
        <button class="text-slate-300 hover:text-white text-sm px-3 py-1.5 border border-slate-700 rounded-lg hover:border-slate-500 transition-all">login</button>
      </div>
    </nav>

    <!-- main -->
    <main class="flex-1 flex justify-center px-4 py-8">
      <div class="w-full max-w-md">
        <SessionPicker v-if="store.step === 1" />
        <AmbientConfig v-else-if="store.step === 2" />
        <SessionPlayer v-else-if="store.step === 3" />
      </div>
    </main>

    <!-- footer nudge -->
    <footer class="border-t border-slate-800 px-6 py-3 text-center">
      <p class="text-slate-500 text-xs">
        <template v-if="store.step === 1">sign up to save your session history — it's free</template>
        <template v-else-if="store.step === 2">sign up to keep your ambient mix — it's free</template>
        <template v-else>sign up to track your focus history — it's free</template>
      </p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useSessionStore } from './stores/session'
import SessionPicker from './components/SessionPicker.vue'
import AmbientConfig from './components/AmbientConfig.vue'
import SessionPlayer from './components/SessionPlayer.vue'

const store = useSessionStore()
</script>

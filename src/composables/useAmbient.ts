import { ref, watch } from 'vue'
import type { AmbientSoundId } from '../data/playlists'

// Map sound IDs to audio file paths (place MP3s in /public/sounds/)
const SOUND_URLS: Record<AmbientSoundId, string> = {
  rain: '/sounds/rain.mp3',
  cafe: '/sounds/cafe.mp3',
  forest: '/sounds/forest.mp3',
  wind: '/sounds/wind.mp3',
}

export function useAmbient() {
  const audioNodes = new Map<AmbientSoundId, HTMLAudioElement>()

  function getOrCreate(id: AmbientSoundId): HTMLAudioElement {
    if (!audioNodes.has(id)) {
      const audio = new Audio(SOUND_URLS[id])
      audio.loop = true
      audioNodes.set(id, audio)
    }
    return audioNodes.get(id)!
  }

  function play(ids: Set<AmbientSoundId>, volume: number) {
    const normalizedVol = volume / 100

    // stop sounds no longer selected
    for (const [id, audio] of audioNodes) {
      if (!ids.has(id)) {
        audio.pause()
        audio.currentTime = 0
      }
    }

    // start/update selected sounds
    for (const id of ids) {
      const audio = getOrCreate(id)
      audio.volume = normalizedVol
      if (audio.paused) {
        audio.play().catch(() => {
          // autoplay blocked — user interaction required
        })
      } else {
        audio.volume = normalizedVol
      }
    }
  }

  function stop() {
    for (const audio of audioNodes.values()) {
      audio.pause()
      audio.currentTime = 0
    }
  }

  function setVolume(volume: number) {
    const normalizedVol = volume / 100
    for (const audio of audioNodes.values()) {
      audio.volume = normalizedVol
    }
  }

  function destroy() {
    stop()
    audioNodes.clear()
  }

  return { play, stop, setVolume, destroy }
}

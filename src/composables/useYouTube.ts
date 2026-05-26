import { ref, onUnmounted } from 'vue'

declare global {
  interface Window {
    YT: any
    onYouTubeIframeAPIReady: () => void
  }
}

let apiLoaded = false
let apiLoadCallbacks: (() => void)[] = []

function loadYouTubeAPI(): Promise<void> {
  return new Promise((resolve) => {
    if (apiLoaded) { resolve(); return }
    apiLoadCallbacks.push(resolve)
    if (document.getElementById('yt-api-script')) return

    const script = document.createElement('script')
    script.id = 'yt-api-script'
    script.src = 'https://www.youtube.com/iframe_api'
    document.head.appendChild(script)

    window.onYouTubeIframeAPIReady = () => {
      apiLoaded = true
      apiLoadCallbacks.forEach(cb => cb())
      apiLoadCallbacks = []
    }
  })
}

export function useYouTube(containerId: string) {
  const player = ref<any>(null)
  const ready = ref(false)

  async function init(videoId: string, volume: number) {
    await loadYouTubeAPI()
    player.value = new window.YT.Player(containerId, {
      videoId,
      playerVars: {
        autoplay: 1,
        controls: 0,
        modestbranding: 1,
        rel: 0,
        iv_load_policy: 3,
      },
      events: {
        onReady: (e: any) => {
          e.target.setVolume(volume)
          e.target.playVideo()
          ready.value = true
        },
      },
    })
  }

  function setVolume(volume: number) {
    player.value?.setVolume(volume)
  }

  function destroy() {
    player.value?.destroy()
    player.value = null
    ready.value = false
  }

  onUnmounted(destroy)

  return { player, ready, init, setVolume, destroy }
}

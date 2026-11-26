import { ref, onUnmounted } from 'vue'

export function useGeolocation({ ghost = ref(false) } = {}) {
  const coords = ref(null)
  const error = ref(null)
  let watchId = null

  function start() {
    if (!navigator.geolocation) {
      error.value = 'Geolocation unsupported'
      return
    }
    watchId = navigator.geolocation.watchPosition(
      (pos) => {
        if (ghost.value) return
        coords.value = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          accuracy: pos.coords.accuracy,
          ts: Date.now(),
        }
      },
      (e) => (error.value = e.message),
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 10000 }
    )
  }

  function stop() {
    if (watchId) navigator.geolocation.clearWatch(watchId)
    watchId = null
  }

  onUnmounted(stop)
  return { coords, error, start, stop }
}

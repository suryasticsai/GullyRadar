<template>
  <div class="relative h-screen w-full overflow-hidden bg-gray-950">
    <!-- Map container -->
    <div id="map" class="absolute inset-0 z-0" />

    <!-- Top navbar -->
    <div class="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 py-3 bg-gray-900/80 backdrop-blur-md border-b border-gray-700/50">
      <div class="flex items-center gap-2">
        <span class="text-2xl">📡</span>
        <span class="font-bold text-white text-lg tracking-wide">GullyRadar</span>
      </div>
      <div class="flex items-center gap-2">
        <span
          class="text-xs px-2 py-1 rounded-full font-medium"
          :class="coords ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'"
        >
          {{ coords ? '🟢 GPS Active' : '🟡 Locating...' }}
        </span>
      </div>
    </div>

    <!-- Layer components -->
    <LiveLayer />
    <POILayer />
    <PostLayer />
    <RideLayer />

    <!-- Bottom stats bar -->
    <div class="absolute bottom-0 left-0 right-0 z-20 flex items-center justify-around px-4 py-3 bg-gray-900/80 backdrop-blur-md border-t border-gray-700/50">
      <div class="text-center">
        <div class="text-xs text-gray-400">Latitude</div>
        <div class="text-sm font-mono text-white">{{ coords ? coords.lat.toFixed(5) : '—' }}</div>
      </div>
      <div class="w-px h-8 bg-gray-700" />
      <div class="text-center">
        <div class="text-xs text-gray-400">Longitude</div>
        <div class="text-sm font-mono text-white">{{ coords ? coords.lng.toFixed(5) : '—' }}</div>
      </div>
      <div class="w-px h-8 bg-gray-700" />
      <div class="text-center">
        <div class="text-xs text-gray-400">Accuracy</div>
        <div class="text-sm font-mono text-white">{{ coords ? Math.round(coords.accuracy) + 'm' : '—' }}</div>
      </div>
    </div>

    <!-- Recenter button -->
    <button
      v-if="coords"
      @click="recenter"
      class="absolute right-4 bottom-24 z-20 w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-500 text-white shadow-lg flex items-center justify-center text-xl transition-all active:scale-95"
      title="Recenter map"
    >
      🎯
    </button>

    <!-- Geolocation error -->
    <div
      v-if="geoError"
      class="absolute top-20 left-4 right-4 z-20 bg-red-900/80 border border-red-500/40 text-red-200 text-sm rounded-xl px-4 py-3 backdrop-blur-md"
    >
      ⚠️ {{ geoError }}
    </div>
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import LiveLayer from '@/components/map/LiveLayer.vue'
import POILayer from '@/components/map/POILayer.vue'
import PostLayer from '@/components/map/PostLayer.vue'
import RideLayer from '@/components/map/RideLayer.vue'
import { useGeolocation } from '@/composables/useGeolocation.js'

let mapInstance = null
const userMarker = ref(null)
const userCircle = ref(null)
const { coords, error: geoError, start, stop } = useGeolocation()

function recenter() {
  if (coords.value && mapInstance) {
    mapInstance.flyTo([coords.value.lat, coords.value.lng], 16, { animate: true, duration: 1 })
  }
}

onMounted(() => {
  mapInstance = L.map('map', { zoomControl: false }).setView([20.5937, 78.9629], 5)

  // Dark map tiles
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '© <a href="https://carto.com/">CARTO</a>',
    maxZoom: 20,
  }).addTo(mapInstance)

  // Custom zoom controls (top-right, below nav)
  L.control.zoom({ position: 'topright' }).addTo(mapInstance)

  start()
})

watch(
  () => coords.value,
  (pos) => {
    if (!pos || !mapInstance) return
    const { lat, lng, accuracy } = pos

    // User dot marker
    if (!userMarker.value) {
      const icon = L.divIcon({
        className: '',
        html: `<div style="
          width:18px;height:18px;border-radius:50%;
          background:#3b82f6;border:3px solid #fff;
          box-shadow:0 0 0 4px rgba(59,130,246,0.4);
        "></div>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      })
      userMarker.value = L.marker([lat, lng], { icon }).addTo(mapInstance)
      userCircle.value = L.circle([lat, lng], { radius: accuracy, color: '#3b82f6', fillOpacity: 0.1, weight: 1 }).addTo(mapInstance)
      mapInstance.flyTo([lat, lng], 15, { duration: 2 })
    } else {
      userMarker.value.setLatLng([lat, lng])
      userCircle.value.setLatLng([lat, lng]).setRadius(accuracy)
    }
  }
)

onBeforeUnmount(() => {
  stop()
  if (mapInstance) mapInstance.remove()
})
</script>

<style scoped>
#map { height: 100%; width: 100%; }
</style>

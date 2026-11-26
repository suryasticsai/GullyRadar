<template>
  <div class="relative h-screen w-full">
    <div id="map" class="absolute inset-0" />
    <LiveLayer />
    <POILayer />
    <PostLayer />
    <RideLayer />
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
const { coords, start, stop } = useGeolocation()

onMounted(() => {
  mapInstance = L.map('map').setView([0, 0], 13)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
  }).addTo(mapInstance)
  start()
})

watch(
  () => coords.value,
  (newPos) => {
    if (!newPos) return
    const { lat, lng } = newPos
    if (!userMarker.value) {
      userMarker.value = L.marker([lat, lng], { title: 'You' }).addTo(mapInstance)
    } else {
      userMarker.value.setLatLng([lat, lng])
    }
    mapInstance.setView([lat, lng], 15)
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

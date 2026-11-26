import { createWebHashHistory, createRouter } from 'vue-router'
import MapView from '@/components/map/MapShell.vue'

const routes = [
  { path: '/', name: 'Map', component: MapView },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router

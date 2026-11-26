import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import CosmicBackgroundPlugin from 'vue-cosmic-background'
import 'vue-cosmic-background/style.css'
import './styles/tailwind.css'

createApp(App)
  .use(router)
  .use(CosmicBackgroundPlugin, {
    theme: 'dark',
    quality: 'auto',
    interaction: 'pointer',
    seed: 'gullyradar',
  })
  .mount('#app')

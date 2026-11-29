import { createApp } from 'vue'
import '@fontsource-variable/inter'
import './style.css'
import App from './App.vue'
import { enableMotion, vReveal } from './composables/motion.js'

enableMotion()

createApp(App).directive('reveal', vReveal).mount('#app')

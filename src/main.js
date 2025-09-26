import { createApp } from 'vue'
import './reset.css'
import './assets/css/global.css'
import App from './App.vue'
import router from './routes'

createApp(App).use(router).mount('#app')

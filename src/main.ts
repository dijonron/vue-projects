import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { QueryClient } from '@tanstack/vue-query'

import App from './App.vue'
import router from './router'
import './style.css'
import { VueQueryPlugin } from '@tanstack/vue-query'

const app = createApp(App)

const queryClient = new QueryClient()

app.use(createPinia())
app.use(router)
app.use(VueQueryPlugin, { queryClient })

app.mount('#app')

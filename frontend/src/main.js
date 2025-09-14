// src/main.js
import './assets/main.css' // (Vamos criar este arquivo)

import { createApp } from 'vue'
import { createPinia } from 'pinia' // Importa o Pinia

import App from './App.vue'
import router from './router' // Importa nosso mapa de rotas

const app = createApp(App)

app.use(createPinia()) // Diz ao App para usar o Pinia (nosso "cérebro")
app.use(router)      // Diz ao App para usar o Router (nosso "mapa")

app.mount('#app')
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// Importar Quasar y estilos
import { Quasar } from 'quasar'

import '@quasar/extras/material-icons/material-icons.css'
import 'quasar/src/css/index.sass'

const app = createApp(App)

app.use(router)
app.use(Quasar, {
  plugins: {}, // Aquí puedes activar plugins de Quasar (ej: Notify, Dialog, etc.)
})

app.mount('#app')

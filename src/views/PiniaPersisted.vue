<template>
  <q-page class="q-pa-md">
    <q-card class="q-pa-md my-card">

      <!-- Título -->
      <q-card-section>
        <div class="text-h5">📦 Pinia-plugin-persistedstate</div>
        <p>
          <strong>pinia-plugin-persistedstate</strong> es un plugin para 
          <strong>Pinia</strong> que permite guardar el estado en 
          <code>localStorage</code> o <code>sessionStorage</code>.  
          Esto evita que los datos se pierdan al recargar la página o cerrar el navegador.
        </p>
      </q-card-section>

      <q-separator />

      <!-- Instalación -->
      <q-card-section>
        <div class="text-subtitle1 q-mb-sm">⚙️ Instalación</div>
        <pre>
npm install pinia-plugin-persistedstate
        </pre>
        <p>
          Una vez instalado, debes registrarlo en tu aplicación al crear Pinia.  
          Esto se hace normalmente en <code>main.js</code>:
        </p>
        <pre>
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import persistedState from 'pinia-plugin-persistedstate'
import App from './App.vue'

const app = createApp(App)
const pinia = createPinia()

pinia.use(persistedState) // Activar el plugin

app.use(pinia)
app.mount('#app')
        </pre>
      </q-card-section>

      <q-separator />

      <!-- Ejemplo de store -->
      <q-card-section>
        <div class="text-subtitle1 q-mb-sm">📝 Ejemplo de Store Persistente</div>
        <pre>
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', {
  state: () => ({ count: 0 }),
  actions: {
    incrementar() {
      this.count++
    },
    reset() {
      this.count = 0
    }
  },
  persist: true   // 👈 Activa persistencia en localStorage
})
        </pre>
        <p>
          🔹 La propiedad <code>persist: true</code> hace que los datos del estado se guarden en 
          <strong>localStorage</strong> automáticamente.  
          🔹 También puedes personalizarlo para usar <strong>sessionStorage</strong> o una clave diferente.
        </p>
      </q-card-section>

      <q-separator />

      <!-- Personalización -->
      <q-card-section>
        <div class="text-subtitle1 q-mb-sm">🎯 Personalización</div>
        <p>Puedes configurar opciones avanzadas:</p>
        <pre>
persist: {
  storage: sessionStorage,  // Usar sessionStorage en lugar de localStorage
  key: 'mi-app-counter'     // Cambiar la clave de almacenamiento
}
        </pre>
        <p>
          📌 Esto permite manejar diferentes escenarios:  
          - <strong>localStorage</strong>: datos persisten aunque cierres el navegador.  
          - <strong>sessionStorage</strong>: datos persisten solo mientras la pestaña está abierta.  
        </p>
      </q-card-section>

      <q-separator />

      <!-- Beneficios -->
      <q-card-section>
        <div class="text-subtitle1 q-mb-sm">✅ Beneficios</div>
        <ul>
          <li>Mantiene el estado aunque recargues la página.</li>
          <li>Evita tener que reingresar datos manualmente.</li>
          <li>Soporta configuración avanzada para varios casos de uso.</li>
          <li>Ideal para autenticación, carritos de compras, preferencias del usuario, etc.</li>
        </ul>
      </q-card-section>

    </q-card>
  </q-page>
</template>

<script setup>
// No requiere lógica extra, solo es documentación visual
</script>

<style scoped>
.my-card {
  max-width: 950px;
  margin: auto;
}
pre {
  background: #f5f5f5;
  padding: 12px;
  border-radius: 8px;
  overflow-x: auto;
  font-size: 14px;
}
</style>

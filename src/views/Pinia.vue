<template>
  <q-page padding>
    <div class="q-pa-md">
      <q-card class="q-pa-md shadow-2 rounded-borders">
        <q-card-section>
          <h2 class="text-h5 text-primary">📦 Pinia</h2>
          <p>
            <b>Pinia</b> es la librería oficial de gestión de estado para Vue 3 y 
            reemplaza a Vuex. Permite centralizar los datos que quieres compartir entre 
            componentes, de manera sencilla, escalable y con soporte para TypeScript.
          </p>

          <img src = "https://seeklogo.com/images/P/pinia-logo-51BF712FB0-seeklogo.com.png" class="img">

          <p>
            Con Pinia puedes crear <b>stores</b>, que son como pequeñas "cajas" 
            donde guardas datos (<b>state</b>), funciones que modifican esos datos 
            (<b>actions</b>) y valores derivados (<b>getters</b>).
          </p>

          <q-separator spaced />

          <p class="text-subtitle1">⚙️ Instalación:</p>
          <pre>
npm install pinia
          </pre>

          <p>Luego, en tu archivo <code>main.js</code> registras Pinia:</p>
          <pre>
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

const app = createApp(App)
app.use(createPinia())
app.mount('#app')
          </pre>

          <q-separator spaced />

          <p class="text-subtitle1">📄 Ejemplo de un Store:</p>
          <pre>
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', {
  state: () =&gt; ({ count: 0 }),
  actions: {
    incrementar() { this.count++ },
    decrementar() { this.count-- }
  },
  getters: {
    doble: (state) =&gt; state.count * 2
  }
})
          </pre>

          <q-separator spaced />

          <p class="text-subtitle1">💡 Uso en un componente:</p>
          <p>
            Para usar un store en un componente, lo importas y accedes a sus 
            propiedades y métodos directamente:
          </p>
          <pre>
import { useCounterStore } from '@/stores/counter'

const counter = useCounterStore()

console.log(counter.count) // estado
counter.incrementar()      // acción
console.log(counter.doble) // getter
          </pre>

          <q-separator spaced />

          <p class="text-subtitle1">✅ Ventajas de Pinia:</p>
          <ul>
            <li>Más simple que Vuex.</li>
            <li>Compatible con Vue DevTools para depuración.</li>
            <li>Soporta TypeScript de forma nativa.</li>
            <li>Organización clara con state, actions y getters.</li>
            <li>Reactividad automática al cambiar valores.</li>
          </ul>
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<script setup>
// Este componente es solo informativo, no lleva lógica
</script>
<style scoped lang="scss">
.img {
  width: 300px;
  height: auto;
  display: block;
  margin: 16px auto;
}
</style>
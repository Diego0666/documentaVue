<template>
  <q-page class="q-pa-md bg-grey-2">
    <q-card class="q-pa-lg shadow-3 rounded-borders my-card">
      <!-- Encabezado -->
      <q-card-section>
        <div class="text-h5 text-primary flex items-center">
          <q-icon name="widgets" class="q-mr-sm" /> Componentes e Importación en Vue
        </div>
        <div class="text-subtitle2 text-grey-7">
          Aprende qué son los componentes y cómo importarlos en tus proyectos Vue.
        </div>
      </q-card-section>

      <q-separator spaced />

      <!-- Explicación inicial -->
      <q-card-section>
        <p>
          En Vue, un <strong>componente</strong> es una pieza reutilizable de código que combina
          <code>HTML</code>, <code>CSS</code> y <code>JavaScript</code> en un mismo archivo.
        </p>
        <q-list dense bordered separator class="rounded-borders">
          <q-item>
            <q-item-section avatar><q-icon name="public" color="blue" /></q-item-section>
            <q-item-section><strong>Globales</strong>: disponibles en toda la app.</q-item-section>
          </q-item>
          <q-item>
            <q-item-section avatar><q-icon name="place" color="green" /></q-item-section>
            <q-item-section><strong>Locales</strong>: importados en un solo componente.</q-item-section>
          </q-item>
        </q-list>
      </q-card-section>

      <q-separator spaced />

      <!-- Ejemplo de componente local -->
      <q-card-section>
        <div class="text-h6 text-primary flex items-center">
          <q-icon name="smart_button" class="q-mr-sm" /> Ejemplo de un componente local
        </div>

        <p class="q-mt-md">Archivo <code>ButtonCounter.vue</code>:</p>
        <pre><code class="language-vue">
&lt;template&gt;
  &lt;button @click="count++"&gt;Has hecho clic {{ count }} veces&lt;/button&gt;
&lt;/template&gt;

&lt;script setup&gt;
import { ref } from "vue"
const count = ref(0)
&lt;/script&gt;

&lt;style scoped&gt;
button {
  padding: 10px;
  border-radius: 5px;
  background: #027be3;
  color: white;
  cursor: pointer;
}
&lt;/style&gt;
</code></pre>

        <p class="q-mt-md">Para usarlo en otra vista:</p>
        <pre><code class="language-vue">
&lt;template&gt;
  &lt;div&gt;
    &lt;h2&gt;Mi primer componente&lt;/h2&gt;
    &lt;ButtonCounter /&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script setup&gt;
import ButtonCounter from "@/components/ButtonCounter.vue"
&lt;/script&gt;
</code></pre>
      </q-card-section>

      <q-separator spaced />

      <!-- Importación global -->
      <q-card-section>
        <div class="text-h6 text-primary flex items-center">
          <q-icon name="public" class="q-mr-sm" /> Importación Global
        </div>
        <pre><code class="language-js">
// main.js
import { createApp } from "vue"
import App from "./App.vue"
import ButtonCounter from "./components/ButtonCounter.vue"

const app = createApp(App)
app.component("ButtonCounter", ButtonCounter)
app.mount("#app")
</code></pre>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
</script>

<style scoped>
.my-card {
  max-width: 900px;
  margin: auto;
}
pre {
  background: #f5f5f5;
  padding: 12px;
  border-radius: 8px;
  overflow-x: auto;
  font-size: 14px;
}
code {
  font-family: "Fira Code", monospace;
}
</style>

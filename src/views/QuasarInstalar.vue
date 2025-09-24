<template>
  <q-page class="q-pa-md">
    <q-card class="my-card q-pa-md">

      <!-- Título -->
      <q-card-section>
        <div class="text-h5 text-primary">⚡ Instalar Quasar en un Proyecto Vue Existente</div>
        <p>
          Quasar es un <strong>framework UI</strong> basado en Vue 3 que facilita crear aplicaciones
          <em>responsive</em>, rápidas y modernas con una sola base de código.  
          Si ya tienes un proyecto <strong>Vue con Vite</strong>, puedes añadir Quasar como plugin para
          aprovechar su ecosistema de componentes, utilidades y temas.
        </p>
        </q-card-section>

      <q-separator />

      <!-- Instalación -->
      <q-card-section>
        <img src = "https://cdn.quasar.dev/logo/svg/quasar-logo-full-inline.svg" class="img">
      </q-card-section>

      <q-separator />

      <!-- Instrucciones -->
      <q-card-section>
        <div class="text-h6">📥 Instalación básica</div>
        <p>Ejecuta los siguientes comandos en tu proyecto Vue:</p>
        <pre>
npm install quasar @quasar/extras
npm install -D @quasar/vite-plugin
        </pre>

        <p>Después, edita tu <code>vite.config.js</code> para integrar el plugin:</p>
        <pre>
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { quasar } from '@quasar/vite-plugin'

export default defineConfig({
  plugins: [
    vue(),
    quasar({
      sassVariables: 'src/quasar-variables.sass'
    })
  ]
})
        </pre>
      </q-card-section>

      <q-separator />

      <!-- Detalles importantes -->
      <q-card-section>
        <div class="text-h6">🔎 Archivos y dependencias clave</div>
        <ul>
          <li>
            <strong>@quasar/extras</strong>: incluye <em>iconos</em> (Material, FontAwesome, Ionicons, etc.)
            y fuentes adicionales para usar en tu app.
          </li>
          <li>
            <strong>@quasar/vite-plugin</strong>: plugin que conecta Quasar con el <em>bundler Vite</em>.
          </li>
          <li>
            <code>quasar-variables.sass</code>: aquí puedes sobrescribir variables de diseño
            como colores, tipografías, breakpoints y espaciados.
          </li>
        </ul>
      </q-card-section>

      <q-separator />

      <!-- Ventajas -->
      <q-card-section>
        <div class="text-h6">🚀 Ventajas de usar Quasar en Vue</div>
        <ul>
          <li>Más de <strong>70 componentes</strong> listos para usar (botones, tablas, modales, notificaciones, menús, etc.).</li>
          <li>Compatibilidad con <strong>tema oscuro/claro</strong> sin esfuerzo.</li>
          <li>Diseño <strong>responsive</strong> basado en un sistema de grid similar a Bootstrap.</li>
          <li>Soporte multiplataforma: apps web, móviles (con Cordova o Capacitor) y escritorio (con Electron).</li>
          <li>Utilidades como <code>$q.notify</code>, <code>$q.dialog</code>, validaciones y más.</li>
        </ul>
      </q-card-section>

      <q-separator />

      <!-- Ejemplo de uso -->
      <q-card-section>
        <div class="text-h6">💡 Ejemplo de componente Quasar</div>
        <p>Una vez instalado, puedes usar los componentes directamente:</p>
        <pre>
&lt;template&gt;
  &lt;q-btn color="secondary" label="Soy un botón Quasar" @click="accion" /&gt;
&lt;/template&gt;

&lt;script setup&gt;
function accion() {
  alert("Botón de Quasar funcionando ✅")
}
&lt;/script&gt;
        </pre>
      </q-card-section>

      <q-separator />

      <!-- Botón de prueba -->
      <q-card-actions align="right">
        <q-btn color="primary" label="Probar instalación" @click="saludar" />
      </q-card-actions>

    </q-card>
  </q-page>
</template>

<script setup>
function saludar() {
  alert("✅ ¡Quasar ya está funcionando en tu proyecto Vue con éxito!")
}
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
  font-family: "Fira Code", monospace;
  font-size: 14px;
  overflow-x: auto;
}
.img {
  width: 500px;
  height: auto;
  display: block;
  margin: 16px auto;
}
</style>

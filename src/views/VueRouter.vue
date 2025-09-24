<template>
  <q-page class="q-pa-md">
    <q-card class="my-card q-pa-md">

      <!-- Título -->
      <q-card-section>
        <div class="text-h5 text-primary">🌐 Vue Router</div>
        <p>
          <strong>Vue Router</strong> es la librería oficial de enrutamiento para <strong>Vue.js</strong>.  
          Permite construir <em>Single Page Applications (SPA)</em>, gestionando la navegación entre
          diferentes vistas sin recargar la página.
        </p>

        <img src = "https://www.91temaichang.com/2023/06/09/study-of-vue-router-code/vue-router%E5%B0%81%E9%9D%A2.png" class="img">
      
        <div class="text-h6">📥 Instalación</div>
        <pre>
npm install vue-router
        </pre>
        <p>
          Una vez instalado, puedes crear un archivo <code>router/index.js</code> donde defines tus rutas.
        </p>
      </q-card-section>

      <q-separator />

      <!-- Ejemplo básico -->
      <q-card-section>
        <div class="text-h6">⚡ Ejemplo básico de configuración</div>
        <pre>
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import About from '../views/About.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
        </pre>
        <p>
          En tu <code>main.js</code> debes registrar el router:
        </p>
        <pre>
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

createApp(App).use(router).mount('#app')
        </pre>
      </q-card-section>

      <q-separator />

      <!-- Navegación -->
      <q-card-section>
        <div class="text-h6">🚀 Navegación entre rutas</div>
        <p>Con Vue Router puedes navegar usando:</p>
        <ul>
          <li>
            <strong>Componente &lt;router-link&gt;</strong>:  
            <pre>
&lt;router-link to="/about"&gt;Ir a About&lt;/router-link&gt;
            </pre>
          </li>
          <li>
            <strong>Navegación programática</strong>:  
            <pre>
&lt;script setup&gt;
import { useRouter } from 'vue-router'
const router = useRouter()

function irAHome() {
  router.push('/')
}
&lt;/script&gt;

&lt;template&gt;
  &lt;q-btn label="Ir al Home" @click="irAHome" /&gt;
&lt;/template&gt;
            </pre>
          </li>
        </ul>
      </q-card-section>

      <q-separator />

      <!-- Props en rutas -->
      <q-card-section>
        <div class="text-h6">📦 Props en rutas</div>
        <p>
          Puedes pasar parámetros dinámicos a las rutas y acceder a ellos como <code>props</code> del componente.
        </p>
        <pre>
const routes = [
  { path: '/user/:id', component: User, props: true }
]
        </pre>
        <p>Ejemplo de uso:</p>
        <pre>
&lt;router-link to="/user/123"&gt;Ver Usuario&lt;/router-link&gt;

<!-- En User.vue -->
&lt;template&gt;
  &lt;div&gt;ID del usuario: {{ id }}&lt;/div&gt;
&lt;/template&gt;

&lt;script setup&gt;
defineProps(['id'])
&lt;/script&gt;
        </pre>
      </q-card-section>

      <q-separator />

      <!-- Vistas anidadas -->
      <q-card-section>
        <div class="text-h6">🧩 Rutas anidadas</div>
        <p>
          Vue Router permite tener componentes hijos dentro de una ruta padre.
        </p>
        <pre>
const routes = [
  {
    path: '/dashboard',
    component: DashboardLayout,
    children: [
      { path: 'stats', component: Stats },
      { path: 'profile', component: Profile }
    ]
  }
]
        </pre>
        <p>
          En el componente <code>DashboardLayout.vue</code> debes incluir el <code>&lt;router-view&gt;</code>
          donde se mostrarán las vistas hijas.
        </p>
      </q-card-section>

      <q-separator />

      <!-- Ventajas -->
      <q-card-section>
        <div class="text-h6">✅ Ventajas de Vue Router</div>
        <ul>
          <li>Navegación fluida sin recargar la página.</li>
          <li>Soporte para rutas dinámicas con parámetros.</li>
          <li>Compatibilidad con <strong>lazy loading</strong> para optimizar el rendimiento.</li>
          <li>Protección de rutas con <strong>guards</strong> (beforeEnter, beforeEach).</li>
          <li>Soporte de historial del navegador (adelante, atrás, recarga).</li>
        </ul>
      </q-card-section>

      <!-- Botón de prueba -->
      <q-card-actions align="right">
        <q-btn color="primary" label="Probar Vue Router" @click="saludar" />
      </q-card-actions>

    </q-card>
  </q-page>
</template>

<script setup>
function saludar() {
  alert("🚀 Vue Router listo para gestionar la navegación en tu app Vue.js")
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

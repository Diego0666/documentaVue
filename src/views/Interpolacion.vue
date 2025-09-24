<template>
  <q-page class="q-pa-md bg-grey-1">

    <div class="text-center">
      <h1 class="text-h4 text-primary q-mb-md">🔗 Interpolación en Vue.js</h1>
      <p class="text-subtitle1 text-grey-7">
        La interpolación muestra datos dinámicos en la plantilla.
      </p>
    </div>

    <q-separator class="q-my-md" />

    <!-- Card: Qué es -->
    <q-card class="q-mb-md" bordered>
      <q-card-section>
        <div class="text-h6 text-primary">📘 ¿Qué es la interpolación?</div>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <p>La interpolación en Vue permite insertar valores dinámicos en el HTML utilizando la sintaxis <code>{{ }}</code>.</p>
        <p>Se utiliza tanto en <code>data()</code> como en <code>setup()</code> (Vue 3).</p>
      </q-card-section>
    </q-card>

    <!-- Demostración en vivo (protegida con v-if) -->
    <q-card class="q-mb-md" bordered>
      <q-card-section>
        <div class="text-h6 text-primary">⚡ Demostración en vivo</div>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <!-- guardamos el acceso con v-if para evitar errores si usuario == undefined -->
        <div v-if="usuario">
          <p><strong>Hola {{ usuario.nombre }}</strong></p>
          <p>Mi nombre es {{ usuario.nombre }} y vivo en {{ usuario.ciudad }}</p>
        </div>

        <!-- fallback si usuario no existe (por si algo falla) -->
        <div v-else>
          <p>Usuario no disponible.</p>
        </div>

        <p>El doble de 4 es: {{ 4 * 2 }}</p>
        <p>Mañana será: {{ new Date().getFullYear() + 1 }}</p>
        <p>{{ obtenerSaludo() }}</p>

        <div v-html="mensajeHTML"></div>
      </q-card-section>
    </q-card>

    <!-- Resto de secciones (sintaxis, limitaciones, recursos) -->
    <q-card class="q-mb-md" bordered>
      <q-card-section>
        <div class="text-h6 text-primary">📝 Sintaxis básica</div>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <p>Ejemplo simple usando interpolación:</p>
        <pre>
&lt;h1&gt;Hola {{ usuario.nombre }}&lt;/h1&gt;
        </pre>
      </q-card-section>
    </q-card>

    <q-card class="q-mb-md" bordered>
      <q-card-section>
        <div class="text-h6 text-negative">⚠️ Limitaciones</div>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <ul class="q-mt-sm">
          <li>No ejecutar operaciones pesadas dentro de la interpolación.</li>
          <li>Usar <code>v-html</code> con precaución (XSS).</li>
        </ul>
      </q-card-section>
    </q-card>

    <q-card class="q-mb-md" bordered>
      <q-card-section>
        <div class="text-h6 text-positive">📖 Recursos</div>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <q-list bordered separator>
          <q-item clickable tag="a" href="https://vuejs.org/guide/essentials/template-syntax.html" target="_blank">
            <q-item-section>🌐 Template Syntax (Vue)</q-item-section>
          </q-item>
        </q-list>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { reactive } from 'vue'

/**
 * Definimos usuario como reactive para que usuario.nombre no sea undefined.
 * Si tu componente espera datos remotos, inicialízalo como null y usa v-if en el template.
 */
const usuario = reactive({
  nombre: 'David',
  ciudad: 'Madrid'
})

const mensajeHTML = '<strong>Esto es HTML dinámico</strong>'

function obtenerSaludo() {
  return '¡Bienvenido al mundo de Vue!'
}
</script>

<template>
  <q-page class="q-pa-md bg-grey-1">
    <!-- Encabezado -->
    <div class="text-center">
      <h1 class="text-h4 text-primary q-mb-md">⚡ Composition API en Vue</h1>
      <p class="text-subtitle1 text-grey-7">
        La <strong>Composition API</strong> es una forma moderna de escribir componentes en Vue 3.  
        Se basa en la función <code>setup()</code>, donde puedes usar variables reactivas, métodos  
        y ciclos de vida de forma más flexible que con la Options API.
      </p>
    </div>

    <q-separator class="q-my-md" />

    <!-- Características principales -->
    <q-card class="q-mb-md" bordered>
      <q-card-section>
        <div class="text-h6 text-primary">🔧 Características principales</div>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <q-list bordered separator>
          <q-item>
            <q-item-section avatar><q-icon name="bolt" color="primary" /></q-item-section>
            <q-item-section>
              <code>setup()</code>: Punto de entrada donde defines la lógica del componente.
            </q-item-section>
          </q-item>

          <q-item>
            <q-item-section avatar><q-icon name="repeat" color="primary" /></q-item-section>
            <q-item-section>
              <code>ref()</code>: Crea variables reactivas que actualizan la vista automáticamente.
            </q-item-section>
          </q-item>

          <q-item>
            <q-item-section avatar><q-icon name="hub" color="primary" /></q-item-section>
            <q-item-section>
              <code>reactive()</code>: Convierte un objeto en reactivo.
            </q-item-section>
          </q-item>

          <q-item>
            <q-item-section avatar><q-icon name="hourglass_empty" color="primary" /></q-item-section>
            <q-item-section>
              Ciclos de vida como <code>onMounted()</code> o <code>onUnmounted()</code>.
            </q-item-section>
          </q-item>
        </q-list>
      </q-card-section>
    </q-card>

    <!-- Ejemplo básico -->
    <q-card class="q-mb-md" bordered>
      <q-card-section>
        <div class="text-h6 text-primary">📝 Ejemplo básico</div>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <pre class="bg-grey-2 q-pa-md rounded-borders">
&lt;template&gt;
  &lt;h1&gt;Hola {{ nombre }}&lt;/h1&gt;
&lt;/template&gt;

&lt;script setup&gt;
import { ref } from 'vue'
const nombre = ref("David")
&lt;/script&gt;
        </pre>
      </q-card-section>
    </q-card>

    <!-- Demostración interactiva -->
    <q-card class="q-mb-md" bordered>
      <q-card-section>
        <div class="text-h6 text-positive">⚡ Demostración en vivo</div>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <div>
          <div class="q-mb-md">
            <q-input filled v-model="nombre" label="Escribe tu nombre" />
          </div>
          <q-badge color="primary" class="q-pa-sm">
            Hola {{ nombre }}
          </q-badge>
        </div>
      </q-card-section>
    </q-card>

    <!-- Resumen -->
    <q-card bordered>
      <q-card-section>
        <div class="text-h6 text-secondary">📖 Resumen</div>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <ul>
          <li><code>setup()</code> organiza toda la lógica del componente.</li>
          <li><code>ref()</code> y <code>reactive()</code> crean variables reactivas.</li>
          <li>Los ciclos de vida se manejan con funciones como <code>onMounted()</code>.</li>
        </ul>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'

const nombre = ref("David")
</script>

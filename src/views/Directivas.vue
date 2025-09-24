<template>
  <q-page class="q-pa-md bg-grey-1">
    <!-- Encabezado -->
    <div class="text-center">
      <h1 class="text-h4 text-primary q-mb-md">📌 Directivas en Vue</h1>
      <p class="text-subtitle1 text-grey-7">
        Las <strong>directivas</strong> son atributos especiales con el prefijo <code>v-</code> 
        que añaden comportamiento reactivo y dinámico al DOM.
      </p>
    </div>

    <q-separator class="q-my-md" />

    <!-- Principales Directivas -->
    <q-card class="q-mb-md" bordered>
      <q-card-section>
        <div class="text-h6 text-primary">⚙️ Principales Directivas</div>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <q-list dense bordered>
          <q-item>
            <q-item-section avatar><q-icon name="visibility" color="primary" /></q-item-section>
            <q-item-section>
              <strong>v-if / v-else-if / v-else</strong>: renderiza según condición.
            </q-item-section>
          </q-item>

          <q-item>
            <q-item-section avatar><q-icon name="visibility_off" color="primary" /></q-item-section>
            <q-item-section>
              <strong>v-show</strong>: muestra/oculta un elemento con <code>display</code>.
            </q-item-section>
          </q-item>

          <q-item>
            <q-item-section avatar><q-icon name="format_list_bulleted" color="primary" /></q-item-section>
            <q-item-section>
              <strong>v-for</strong>: itera arrays u objetos.
            </q-item-section>
          </q-item>

          <q-item>
            <q-item-section avatar><q-icon name="link" color="primary" /></q-item-section>
            <q-item-section>
              <strong>v-bind</strong>: enlaza dinámicamente atributos o props.
            </q-item-section>
          </q-item>

          <q-item>
            <q-item-section avatar><q-icon name="edit" color="primary" /></q-item-section>
            <q-item-section>
              <strong>v-model</strong>: enlace bidireccional con inputs.
            </q-item-section>
          </q-item>

          <q-item>
            <q-item-section avatar><q-icon name="touch_app" color="primary" /></q-item-section>
            <q-item-section>
              <strong>v-on</strong>: escucha eventos (<code>@click</code>, <code>@keyup</code>).
            </q-item-section>
          </q-item>

          <q-item>
            <q-item-section avatar><q-icon name="title" color="primary" /></q-item-section>
            <q-item-section>
              <strong>v-text</strong>: inserta texto.
            </q-item-section>
          </q-item>

          <q-item>
            <q-item-section avatar><q-icon name="code" color="primary" /></q-item-section>
            <q-item-section>
              <strong>v-html</strong>: inserta HTML crudo (⚠️ precaución).
            </q-item-section>
          </q-item>

          <q-item>
            <q-item-section avatar><q-icon name="block" color="primary" /></q-item-section>
            <q-item-section>
              <strong>v-pre</strong>: ignora compilación.
            </q-item-section>
          </q-item>

          <q-item>
            <q-item-section avatar><q-icon name="lock" color="primary" /></q-item-section>
            <q-item-section>
              <strong>v-once</strong>: renderiza solo una vez.
            </q-item-section>
          </q-item>

          <q-item>
            <q-item-section avatar><q-icon name="hourglass_empty" color="primary" /></q-item-section>
            <q-item-section>
              <strong>v-cloak</strong>: oculta contenido hasta que Vue inicialice.
            </q-item-section>
          </q-item>
        </q-list>
      </q-card-section>
    </q-card>

    <!-- Ejemplo en vivo -->
    <q-card class="q-mb-md" bordered>
      <q-card-section>
        <div class="text-h6 text-primary">⚡ Ejemplo en vivo</div>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <div>
          <q-input filled v-model="nombre" label="Escribe tu nombre" class="q-mb-sm" />
          <q-btn color="primary" label="Saludar" @click="saludar" />

          <div v-if="mostrar" class="q-mt-md text-positive">
            <q-icon name="check_circle" /> Visible
          </div>

          <ul class="q-mt-md">
            <li v-for="item in lista" :key="item">{{ item }}</li>
          </ul>
        </div>
      </q-card-section>
    </q-card>

    <!-- Resumen -->
    <q-card class="q-mb-md" bordered>
      <q-card-section>
        <div class="text-h6 text-secondary">📖 Resumen</div>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <ul>
          <li>Controlan visibilidad y renderizado.</li>
          <li>Iteran sobre colecciones dinámicamente.</li>
          <li>Escuchan eventos e interacción.</li>
          <li>Manipulan atributos, props y contenido.</li>
          <li>Enlazan datos de forma reactiva.</li>
        </ul>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'

const mostrar = ref(true)
const lista = ref(['Elemento 1', 'Elemento 2', 'Elemento 3'])
const nombre = ref('')

function saludar() {
  if (nombre.value) {
    alert(`¡Hola, ${nombre.value}!`)
  } else {
    alert('Por favor escribe tu nombre.')
  }
}
</script>

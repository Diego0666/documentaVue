<template>
  <q-page class="q-pa-md bg-grey-1">
    <!-- Encabezado -->
    <q-card class="q-pa-md q-mb-lg shadow-3 rounded-borders">
      <q-toolbar class="bg-primary text-white">
        <q-icon name="timeline" class="q-mr-sm" />
        <q-toolbar-title>Ciclo de Vida en Vue.js</q-toolbar-title>
      </q-toolbar>
      <q-card-section>
        <p class="text-body1 text-grey-9">
          El ciclo de vida en Vue.js describe las etapas por las que pasa un
          componente desde que se crea hasta que es destruido. Durante este
          proceso, Vue proporciona <strong>hooks</strong> que permiten ejecutar
          lógica personalizada en cada fase.
        </p>
      </q-card-section>
    </q-card>

    <!-- Etapas principales -->
    <q-card class="q-pa-md q-mb-md shadow-1">
      <q-card-section>
        <div class="text-h6 text-primary">
          <q-icon name="science" class="q-mr-sm" /> 1. Creación
        </div>
        <p>
          Se inicializa el componente, reactividades y eventos,
          pero aún no está montado en el DOM.
        </p>
        <q-list bordered separator>
          <q-item>
            <q-item-section avatar><q-icon name="hourglass_empty" color="primary" /></q-item-section>
            <q-item-section><strong>beforeCreate:</strong> No hay acceso a <code>data</code> ni <code>methods</code>.</q-item-section>
          </q-item>
          <q-item>
            <q-item-section avatar><q-icon name="check_circle" color="positive" /></q-item-section>
            <q-item-section><strong>created:</strong> Ya disponibles <code>data</code>, <code>props</code> y <code>methods</code>, pero no el DOM.</q-item-section>
          </q-item>
        </q-list>
      </q-card-section>
    </q-card>

    <q-card class="q-pa-md q-mb-md shadow-1">
      <q-card-section>
        <div class="text-h6 text-primary">
          <q-icon name="layers" class="q-mr-sm" /> 2. Montaje
        </div>
        <p>El componente se inserta en el DOM.</p>
        <q-list bordered separator>
          <q-item>
            <q-item-section avatar><q-icon name="pending" color="orange" /></q-item-section>
            <q-item-section><strong>beforeMount:</strong> Antes de insertar el DOM virtual en el DOM real.</q-item-section>
          </q-item>
          <q-item>
            <q-item-section avatar><q-icon name="done_all" color="green" /></q-item-section>
            <q-item-section><strong>mounted:</strong> El componente ya está en el DOM, útil para peticiones API o librerías.</q-item-section>
          </q-item>
        </q-list>
      </q-card-section>
    </q-card>

    <q-card class="q-pa-md q-mb-md shadow-1">
      <q-card-section>
        <div class="text-h6 text-primary">
          <q-icon name="autorenew" class="q-mr-sm" /> 3. Actualización
        </div>
        <p>Se ejecuta cuando cambian los datos reactivos del componente.</p>
        <q-list bordered separator>
          <q-item>
            <q-item-section avatar><q-icon name="sync_problem" color="deep-orange" /></q-item-section>
            <q-item-section><strong>beforeUpdate:</strong> Antes de renderizar los cambios en el DOM.</q-item-section>
          </q-item>
          <q-item>
            <q-item-section avatar><q-icon name="update" color="blue" /></q-item-section>
            <q-item-section><strong>updated:</strong> Después de aplicar los cambios en el DOM.</q-item-section>
          </q-item>
        </q-list>
      </q-card-section>
    </q-card>

    <q-card class="q-pa-md q-mb-md shadow-1">
      <q-card-section>
        <div class="text-h6 text-primary">
          <q-icon name="delete_forever" class="q-mr-sm" /> 4. Destrucción
        </div>
        <p>
          Se ejecuta cuando el componente va a ser eliminado del DOM.
        </p>
        <q-list bordered separator>
          <q-item>
            <q-item-section avatar><q-icon name="warning" color="amber" /></q-item-section>
            <q-item-section><strong>beforeUnmount:</strong> Antes de desmontar el componente.</q-item-section>
          </q-item>
          <q-item>
            <q-item-section avatar><q-icon name="delete" color="red" /></q-item-section>
            <q-item-section><strong>unmounted:</strong> Después de desmontarlo completamente.</q-item-section>
          </q-item>
        </q-list>
      </q-card-section>
    </q-card>

    <!-- Ejemplo de uso -->
    <q-card class="q-pa-md shadow-3">
      <q-card-section>
        <div class="text-h6 text-secondary">
          <q-icon name="code" class="q-mr-sm" /> Ejemplo de Hooks en Vue 3
        </div>
        <pre class="bg-grey-2 q-pa-md rounded-borders">
&lt;script setup&gt;
import { 
  onBeforeMount, onMounted, 
  onBeforeUpdate, onUpdated, 
  onBeforeUnmount, onUnmounted 
} from 'vue'

onBeforeMount(() => console.log('Antes de montar'))
onMounted(() => console.log('Montado en el DOM'))
onBeforeUpdate(() => console.log('Antes de actualizar'))
onUpdated(() => console.log('Actualizado'))
onBeforeUnmount(() => console.log('Antes de desmontar'))
onUnmounted(() => console.log('Desmontado'))
&lt;/script&gt;
        </pre>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
// No necesitas lógica extra aquí, solo la estructura visual con Quasar.
</script>

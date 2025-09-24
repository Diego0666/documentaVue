<template>
  <q-page class="q-pa-md bg-grey-1">
    <!-- Encabezado -->
    <div class="text-center">
      <h1 class="text-h4 text-primary q-mb-md">⚡ Options API en Vue</h1>
      <p class="text-subtitle1 text-grey-7">
        La <strong>Options API</strong> es la forma clásica de trabajar con Vue.  
        Se llama "Options" porque organizamos el código en diferentes <em>opciones</em>.
      </p>
    </div>

    <q-separator class="q-my-md" />

    <!-- Sección: Opciones principales -->
    <q-card class="q-mb-md" bordered>
      <q-card-section>
        <div class="text-h6 text-primary">🔧 Principales Opciones</div>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <q-list bordered separator>
          <q-item>
            <q-item-section avatar><q-icon name="storage" color="primary" /></q-item-section>
            <q-item-section>
              <code>data</code>: Variables que se usan en el template.
            </q-item-section>
          </q-item>

          <q-item>
            <q-item-section avatar><q-icon name="functions" color="primary" /></q-item-section>
            <q-item-section>
              <code>methods</code>: Funciones que interactúan con los datos.
            </q-item-section>
          </q-item>

          <q-item>
            <q-item-section avatar><q-icon name="calculate" color="primary" /></q-item-section>
            <q-item-section>
              <code>computed</code>: Propiedades calculadas basadas en otras variables.
            </q-item-section>
          </q-item>

          <q-item>
            <q-item-section avatar><q-icon name="visibility" color="primary" /></q-item-section>
            <q-item-section>
              <code>watch</code>: Observa cambios en variables y reacciona automáticamente.
            </q-item-section>
          </q-item>
        </q-list>
      </q-card-section>
    </q-card>

    <!-- Ejemplo práctico -->
    <q-card class="q-mb-md" bordered>
      <q-card-section>
        <div class="text-h6 text-primary">📝 Ejemplo de componente</div>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <pre class="bg-grey-2 q-pa-md rounded-borders">
&lt;script&gt;
export default {
  data() {
    return {
      mensaje: "Hola desde Options API",
      contador: 0
    }
  },
  computed: {
    dobleContador() {
      return this.contador * 2
    }
  },
  methods: {
    aumentar() {
      this.contador++
    },
    reiniciar() {
      this.contador = 0
    }
  },
  watch: {
    contador(nuevoValor, valorAnterior) {
      console.log("El contador cambió de", valorAnterior, "a", nuevoValor)
    }
  }
}
&lt;/script&gt;
        </pre>
      </q-card-section>
    </q-card>

    <!-- Demostración en vivo -->
    <q-card class="q-mb-md" bordered>
      <q-card-section>
        <div class="text-h6 text-positive">⚡ Demostración en vivo</div>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <div>
          <div class="q-mb-md">
            <q-badge color="primary" class="q-pa-sm">{{ mensaje }}</q-badge>
          </div>
          <div class="q-mb-sm">
            <q-badge color="secondary" class="q-pa-sm">
              Contador: {{ contador }}
            </q-badge>
          </div>
          <div class="q-mb-md">
            <q-badge color="teal" class="q-pa-sm">
              Doble contador: {{ dobleContador }}
            </q-badge>
          </div>
          <q-btn color="primary" label="Aumentar" @click="aumentar" class="q-mr-sm" />
          <q-btn color="negative" label="Reiniciar" @click="reiniciar" />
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
          <li><code>data</code> guarda las variables.</li>
          <li><code>computed</code> genera valores derivados.</li>
          <li><code>methods</code> son las funciones para interactuar.</li>
          <li><code>watch</code> escucha cambios en variables.</li>
        </ul>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script>
export default {
  data() {
    return {
      mensaje: "Hola desde Options API",
      contador: 0
    }
  },
  computed: {
    dobleContador() {
      return this.contador * 2
    }
  },
  methods: {
    aumentar() {
      this.contador++
    },
    reiniciar() {
      this.contador = 0
    }
  },
  watch: {
    contador(nuevoValor, valorAnterior) {
      console.log("El contador cambió de", valorAnterior, "a", nuevoValor)
    }
  }
}
</script>

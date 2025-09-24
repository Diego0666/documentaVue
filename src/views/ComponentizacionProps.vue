<template>
  <q-page class="q-pa-md">
    <q-card class="my-card q-pa-lg">
      <!-- Encabezado -->
      <q-card-section>
        <div class="text-h5 text-primary">🔗 Componentización con Props</div>
        <div class="text-subtitle2 text-grey">
          Las <strong>props</strong> permiten que un componente <em>padre</em> envíe información
          a un <em>hijo</em>. Son la base para crear componentes <strong>reutilizables</strong>.
        </div>
      </q-card-section>

      <q-separator />

      <!-- Explicación -->
      <q-card-section>
        <p>
          En Vue 3, las <strong>props</strong> son valores que un componente recibe de su padre.
          Esto permite:
        </p>
        <ul>
          <li>Reutilizar un mismo componente con diferentes datos.</li>
          <li>Separar la lógica del diseño.</li>
          <li>Mejorar la organización del código.</li>
        </ul>
      </q-card-section>

      <q-separator />

      <!-- Ejemplo básico -->
      <q-card-section>
        <div class="text-h6 text-primary">Ejemplo básico</div>
        <pre><code class="language-vue">
&lt;!-- Hijo: Card.vue --&gt;
&lt;template&gt;
  &lt;div&gt;
    &lt;h3&gt;{{ titulo }}&lt;/h3&gt;
    &lt;p&gt;{{ descripcion }}&lt;/p&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script&gt;
export default {
  props: {
    titulo: String,
    descripcion: String
  }
}
&lt;/script&gt;

&lt;!-- Padre --&gt;
&lt;Card titulo="Vue 3" descripcion="Framework progresivo" /&gt;
</code></pre>
      </q-card-section>

      <q-separator />

      <!-- Tipos de props -->
      <q-card-section>
        <div class="text-h6 text-primary">Tipos de Props</div>
        <p>Las props pueden ser de distintos tipos:</p>
        <pre><code class="language-js">
props: {
  mensaje: String,         // texto
  edad: Number,            // número
  activo: Boolean,         // true / false
  etiquetas: Array,        // lista
  usuario: Object          // objeto
}
</code></pre>
      </q-card-section>

      <q-separator />

      <!-- Props con valores por defecto -->
      <q-card-section>
        <div class="text-h6 text-primary">Props con Valores por Defecto</div>
        <p>También puedes definir valores por defecto:</p>
        <pre><code class="language-js">
props: {
  titulo: {
    type: String,
    default: "Título por defecto"
  },
  contador: {
    type: Number,
    default: 0
  }
}
</code></pre>
      </q-card-section>

      <q-separator />

      <!-- Validación de props -->
      <q-card-section>
        <div class="text-h6 text-primary">Validación de Props</div>
        <p>Puedes añadir validaciones personalizadas:</p>
        <pre><code class="language-js">
props: {
  edad: {
    type: Number,
    required: true,
    validator: (valor) => valor &gt;= 18
  }
}
</code></pre>
        <p>
          En este ejemplo, la prop <code>edad</code> es obligatoria y debe ser mayor o igual a 18.
        </p>
      </q-card-section>

      <q-separator />

      <!-- Pasar funciones como props -->
      <q-card-section>
        <div class="text-h6 text-primary">Pasar Funciones como Props</div>
        <p>También se pueden pasar funciones para comunicación padre → hijo:</p>
        <pre><code class="language-vue">
&lt;!-- Hijo: Boton.vue --&gt;
&lt;template&gt;
  &lt;button @click="accion()"&gt;Ejecutar&lt;/button&gt;
&lt;/template&gt;

&lt;script&gt;
export default {
  props: {
    accion: Function
  }
}
&lt;/script&gt;

&lt;!-- Padre --&gt;
&lt;Boton :accion="saludar" /&gt;

&lt;script setup&gt;
function saludar() {
  alert("Hola desde el padre!")
}
&lt;/script&gt;
</code></pre>
      </q-card-section>

      <q-separator />

      <!-- Buenas prácticas -->
      <q-card-section>
        <div class="text-h6 text-primary">✅ Buenas Prácticas</div>
        <ul>
          <li>Siempre define el <strong>tipo</strong> de cada prop.</li>
          <li>Usa <strong>valores por defecto</strong> cuando sea posible.</li>
          <li>Evita usar props como <em>variables mutables</em> en el hijo.</li>
          <li>Si un hijo necesita cambiar datos, usa <strong>emit</strong> para notificar al padre.</li>
        </ul>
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
  padding: 10px;
  border-radius: 8px;
  overflow-x: auto;
}
code {
  font-family: "Fira Code", monospace;
}
</style>

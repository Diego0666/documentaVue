<template>
  <q-page class="q-pa-md bg-grey-1">

    <!-- Encabezado -->
    <q-card class="q-pa-md q-mb-md shadow-2">
      <q-card-section>
        <div class="text-h5 text-primary text-bold">¿Qué es Vue.js?</div>
        <div class="text-subtitle1 text-grey-7">
          Una introducción sencilla y clara
        </div>
        <img src = "https://www.blogsaays.com/wp-content/uploads/2021/05/Vue-js.png" class="img">
      </q-card-section>
    </q-card>

    <!-- Contenido principal -->
    <q-card class="q-pa-md q-mb-md">
      <q-card-section>
        <div class="text-body1">
          <p>
            <strong>Vue.js</strong> es un <em>framework progresivo</em> de JavaScript
            usado para construir interfaces de usuario y aplicaciones web.
            Fue creado en <strong>2014</strong> por <strong>Evan You</strong>, con la idea
            de ser más ligero y fácil de aprender que otros frameworks como Angular o React.
          </p>
          <p>
            Su diseño está enfocado en la <strong>facilidad de adopción</strong>, lo que significa
            que puedes usar Vue de forma gradual: desde añadir interactividad a un
            pequeño sitio web hasta construir aplicaciones completas de una sola página (SPA).
          </p>
        </div>
      </q-card-section>
    </q-card>

    <!-- Características -->
    <q-card class="q-pa-md q-mb-md">
      <q-card-section>
        <div class="text-h6 text-secondary text-bold">✨ Características principales</div>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <ul class="q-pl-md">
          <li><strong>Reactividad:</strong> Vue actualiza automáticamente la interfaz cuando cambian los datos.</li>
          <li><strong>Componentes:</strong> Permite dividir la aplicación en bloques reutilizables y organizados.</li>
          <li><strong>Sintaxis simple:</strong> Su curva de aprendizaje es más suave comparada con otros frameworks.</li>
          <li><strong>Compatibilidad:</strong> Puede integrarse con librerías o proyectos existentes.</li>
          <li><strong>Ecosistema:</strong> Ofrece herramientas oficiales como <code>Vue Router</code> (navegación) y <code>Pinia</code> (gestión de estado).</li>
        </ul>
      </q-card-section>
    </q-card>

    <!-- Ventajas -->
    <q-card class="q-pa-md q-mb-md">
      <q-card-section>
        <div class="text-h6 text-indigo text-bold">🚀 Ventajas de usar Vue</div>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <q-list bordered separator>
          <q-item>
            <q-item-section>✅ Fácil de aprender para principiantes.</q-item-section>
          </q-item>
          <q-item>
            <q-item-section>✅ Gran documentación y comunidad activa.</q-item-section>
          </q-item>
          <q-item>
            <q-item-section>✅ Ligero y rápido en comparación con otros frameworks.</q-item-section>
          </q-item>
          <q-item>
            <q-item-section>✅ Compatible con TypeScript.</q-item-section>
          </q-item>
          <q-item>
            <q-item-section>✅ Amplio ecosistema de plugins y herramientas.</q-item-section>
          </q-item>
        </q-list>
      </q-card-section>
    </q-card>

    <!-- Sección final -->
    <q-card class="q-pa-md">
      <q-card-section>
        <div class="text-h6 text-positive text-bold">¿Por qué aprender Vue?</div>
        <p>
          Si estás empezando en el mundo del desarrollo frontend, Vue es una de
          las mejores opciones porque combina <strong>facilidad de uso</strong> con
          <strong>potencia</strong> para proyectos grandes. Además, tiene una gran
          comunidad, excelente documentación y es usado en empresas como Alibaba,
          Xiaomi, GitLab y muchas más.
        </p>
      </q-card-section>
    </q-card>

  </q-page>
</template>

<script setup>
// Nada adicional por ahora
</script>
<style scoped>
.img {
  width: 450px;
  height: auto;
  display: block;
  margin: 16px auto;
}
</style>

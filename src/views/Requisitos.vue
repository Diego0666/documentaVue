<template>
  <q-page class="q-pa-md bg-grey-1">
    <!-- Título principal -->
    <div class="text-center">
      <h1 class="text-h4 text-primary q-mb-md">🔧 Requisitos para usar Vue.js</h1>
      <p class="text-subtitle1 text-grey-7">
        Antes de comenzar con Vue.js, asegúrate de contar con los siguientes requisitos en tu equipo y conocimientos básicos.
      </p>
    </div>

    <q-separator class="q-my-md" />

    <!-- Requisitos técnicos -->
    <q-card class="q-mb-md" bordered>
      <q-card-section>
        <div class="text-h6 text-primary">🖥️ Requisitos Técnicos</div>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <ul class="q-mt-sm">
          <li>
            Un editor de código recomendado: <strong>Visual Studio Code</strong> 
            (extensiones útiles: Vetur o Volar para Vue).
          </li>
          <img src = "https://logospng.org/download/visual-studio-code/visual-studio-code-4096.png" class="img">
          <li>
            <strong>Node.js</strong> (versión recomendada: <code>18 LTS</code> o superior).
            <br />
            <img src = "https://logos-download.com/wp-content/uploads/2016/09/Node_logo_NodeJS.png" class="img2">
            <small class="text-grey-7">⚡ Comprueba tu versión con <code>node -v</code></small>
          </li>
          <li>
            <strong>NPM</strong> (gestor de paquetes incluido con Node.js) o <strong>Yarn</strong>.
            <br />
            <img src = "https://logospng.org/download/npm/npm-1024.png" class="img2">
            <small class="text-grey-7">Ejemplo: <code>npm install -g @vue/cli</code></small>
          </li>
          <li>
            Navegador actualizado (Chrome, Firefox, Edge, Safari).
          </li>
          <img src="https://cdn.pixabay.com/photo/2016/04/13/14/27/google-chrome-1326908_1280.png" class="img4">
        </ul>
      </q-card-section>
    </q-card>

    <!-- Conocimientos previos -->
    <q-card class="q-mb-md" bordered>
      <q-card-section>
        <div class="text-h6 text-primary">📚 Conocimientos Previos</div>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <ul class="q-mt-sm">
          <li>HTML5 y etiquetas semánticas.</li>
          <li>CSS3 y conceptos básicos de diseño responsivo (Flexbox, Grid).</li>
          <li>JavaScript básico (variables, funciones, objetos, arrays, eventos).</li>
          <li>Uso de la terminal/comandos básicos (crear carpetas, navegar entre directorios).</li>
        </ul>
      </q-card-section>
    </q-card>

    <!-- Opcionales -->
    <q-card class="q-mb-md" bordered>
      <q-card-section>
        <div class="text-h6 text-primary">✨ Requisitos Opcionales</div>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <ul class="q-mt-sm">
          <li>Conocimientos en <strong>ES6+</strong> (arrow functions, import/export, promesas, async/await).</li>
          <li>Experiencia básica con <strong>Git y GitHub</strong> para control de versiones.</li>
          <li>Familiaridad con algún framework CSS (Bootstrap, Tailwind, Quasar, etc.).</li>
          <li>Nociones sobre <strong>SPA</strong> (Single Page Applications).</li>
        </ul>
      </q-card-section>
    </q-card>

    <!-- Extra: Recursos -->
    <q-card class="q-mb-md" bordered>
      <q-card-section>
        <div class="text-h6 text-positive">📖 Recursos recomendados</div>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <q-list bordered separator>
          <q-item clickable tag="a" href="https://vuejs.org/" target="_blank">
            <q-item-section>🌐 Documentación oficial de Vue.js</q-item-section>
          </q-item>
          <q-item clickable tag="a" href="https://nodejs.org/" target="_blank">
            <q-item-section>📥 Descargar Node.js</q-item-section>
          </q-item>
          <q-item clickable tag="a" href="https://code.visualstudio.com/" target="_blank">
            <q-item-section>💻 Visual Studio Code</q-item-section>
          </q-item>
        </q-list>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
// Nada adicional por ahora
</script>
<style scoped lang="scss">
.img{
  width: 70px;
  margin-top: 10px;
  margin-bottom: 10px;
}
.img2{
  width: 110px;
  margin-top: 10px;
  margin-bottom: 10px;
}
.img4{
  width: 65px;
  margin-top: 10px;
  margin-bottom: 10px;
}
</style>

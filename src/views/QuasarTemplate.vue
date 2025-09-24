<template>
  <q-page class="q-pa-md">
    <q-card class="my-card q-pa-lg">
      <!-- Encabezado -->
      <q-card-section>
        <div class="text-h5 text-primary">⚡ Creación de un Proyecto con Quasar CLI</div>
        <div class="text-subtitle2 text-grey">
          Aprende paso a paso cómo iniciar un proyecto con <strong>Quasar</strong>, un framework basado en Vue
          que permite desarrollar aplicaciones Web, Móviles (con Cordova / Capacitor) y de Escritorio (con Electron) 
          usando un mismo código.
        </div>
      </q-card-section>

      <q-separator />

      <!-- Qué es Quasar -->
      <q-card-section>
        <div class="text-h6 text-primary">¿Qué es Quasar?</div>
        <p>
          <strong>Quasar Framework</strong> es una herramienta que expande el poder de Vue.js. Con ella puedes:
        </p>
        <ul>
          <li>📱 Crear <strong>apps móviles</strong> (Android / iOS).</li>
          <li>💻 Crear <strong>apps de escritorio</strong> con Electron.</li>
          <li>🌐 Crear <strong>aplicaciones web SPA</strong>, PWA y SSR.</li>
          <li>🎨 Usar componentes listos y un <em>design system</em> muy completo.</li>
        </ul>
      </q-card-section>

      <q-separator />

      <!-- Instalación de Quasar CLI -->
      <q-card-section>
        <div class="text-h6 text-primary">1️⃣ Instalar Quasar CLI</div>
        <p>
          Antes de crear un proyecto, asegúrate de tener <code>Node.js</code> instalado en tu computadora.
          Para instalar Quasar CLI globalmente:
        </p>
        <pre><code class="language-bash">
npm install -g @quasar/cli
</code></pre>
      </q-card-section>

      <q-separator />

      <!-- Creación del proyecto -->
      <q-card-section>
        <div class="text-h6 text-primary">2️⃣ Crear un nuevo proyecto</div>
        <p>
          Una vez instalado, ejecuta el comando para generar un proyecto base:
        </p>
        <pre><code class="language-bash">
npm create quasar
</code></pre>
        <p>
          El asistente te pedirá información como:
        </p>
        <ul>
          <li>📛 Nombre del proyecto.</li>
          <li>📂 Carpeta de instalación.</li>
          <li>🛠️ Lenguaje (JavaScript o TypeScript).</li>
          <li>🎨 Estilo (CSS, SCSS, Sass, Less, Stylus).</li>
          <li>📦 Manejador de paquetes (npm, yarn, pnpm, bun).</li>
          <li>🔒 Configuración de ESLint y formato de código.</li>
        </ul>
      </q-card-section>

      <q-separator />

      <!-- Instalación de dependencias -->
      <q-card-section>
        <div class="text-h6 text-primary">3️⃣ Instalar dependencias</div>
        <p>
          Una vez creado el proyecto, ingresa a la carpeta generada e instala las dependencias:
        </p>
        <pre><code class="language-bash">
cd nombre-proyecto
npm install
</code></pre>
      </q-card-section>

      <q-separator />

      <!-- Levantar el servidor de desarrollo -->
      <q-card-section>
        <div class="text-h6 text-primary">4️⃣ Iniciar el servidor de desarrollo</div>
        <p>
          Ahora ya puedes ejecutar tu app en modo desarrollo:
        </p>
        <pre><code class="language-bash">
quasar dev
</code></pre>
        <p>
          Esto abrirá un servidor local, normalmente en <code>http://localhost:9000</code>,
          donde podrás ver tu aplicación funcionando en vivo.
        </p>
      </q-card-section>

      <q-separator />

      <!-- Estructura del proyecto -->
      <q-card-section>
        <div class="text-h6 text-primary">📂 Estructura del Proyecto</div>
        <p>Al crear un proyecto con Quasar, se generan carpetas como:</p>
        <ul>
          <li><code>src/</code> → Contiene el código fuente de la app.</li>
          <li><code>src/pages/</code> → Vistas de la aplicación.</li>
          <li><code>src/components/</code> → Componentes reutilizables.</li>
          <li><code>src/layouts/</code> → Diseños base (con headers, sidebars, etc.).</li>
          <li><code>quasar.config.js</code> → Configuración principal del proyecto.</li>
        </ul>
      </q-card-section>

      <q-separator />

      <!-- Otros comandos útiles -->
      <q-card-section>
        <div class="text-h6 text-primary">⚙️ Otros Comandos Útiles</div>
        <pre><code class="language-bash">
quasar build   # Construir la app para producción
quasar dev -m pwa     # Ejecutar como Progressive Web App
quasar dev -m cordova # Ejecutar como app móvil (Cordova)
quasar dev -m electron # Ejecutar como app de escritorio
</code></pre>
      </q-card-section>

      <q-separator />

      <!-- Buenas prácticas -->
      <q-card-section>
        <div class="text-h6 text-primary">✅ Buenas Prácticas Iniciales</div>
        <ul>
          <li>Define bien si usarás <strong>JavaScript o TypeScript</strong> desde el inicio.</li>
          <li>Organiza tus componentes en carpetas para mayor orden.</li>
          <li>Configura <code>ESLint</code> y <code>Prettier</code> para un código consistente.</li>
          <li>Usa layouts para separar estructura de contenido.</li>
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

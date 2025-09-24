<template>
  <div class="q-pa-md">
    <q-card flat bordered class="q-pa-lg">
      <h2 class="text-h5 text-primary">Creación de un Proyecto con Vue + Vite</h2>

      <p>
        Para iniciar un proyecto moderno con Vue 3, se recomienda usar <strong>Vite</strong> 
        en lugar de Vue CLI, ya que ofrece mayor velocidad, soporte para ESModules 
        y un entorno de desarrollo más ligero.
      </p>

      <h3 class="text-h6 text-secondary">📌 Pasos básicos de creación</h3>
      <q-separator spaced />
      <pre>
npm create vite@latest nombre-proyecto
cd nombre-proyecto
npm install
npm run dev
      </pre>

      <p>
        Esto generará un entorno rápido y moderno usando <strong>Vite</strong> como bundler 
        y Vue 3 como framework principal.
      </p>

      <h3 class="text-h6 text-secondary">📂 Estructura inicial del proyecto</h3>
      <q-separator spaced />
      <ul>
        <li><strong>index.html</strong> – Punto de entrada del proyecto.</li>
        <li><strong>src/main.js</strong> – Archivo principal donde se monta la app Vue.</li>
        <li><strong>src/App.vue</strong> – Componente raíz de la aplicación.</li>
        <li><strong>src/assets/</strong> – Carpeta para imágenes, íconos y estilos.</li>
        <li><strong>vite.config.js</strong> – Configuración de Vite.</li>
        <li><strong>package.json</strong> – Dependencias y scripts del proyecto.</li>
      </ul>

      <h3 class="text-h6 text-secondary">⚙️ Opciones al crear el proyecto</h3>
      <q-separator spaced />
      <p>
        Durante la creación, Vite te pedirá que elijas el framework y el lenguaje:
      </p>
      <ul>
        <li><strong>Vanilla</strong> – Proyecto sin framework.</li>
        <li><strong>Vue</strong> – Proyecto con Vue 3.</li>
        <li><strong>React</strong> – Proyecto con React.</li>
        <li><strong>Svelte</strong> – Proyecto con Svelte.</li>
      </ul>
      <p>
        Además, puedes elegir <strong>JavaScript</strong> o <strong>TypeScript</strong>.
      </p>

      <h3 class="text-h6 text-secondary">🚀 Comandos principales</h3>
      <q-separator spaced />
      <ul>
        <li><code>npm run dev</code> – Inicia el servidor de desarrollo.</li>
        <li><code>npm run build</code> – Genera la versión lista para producción.</li>
        <li><code>npm run preview</code> – Previsualiza la app en modo producción.</li>
      </ul>

      <h3 class="text-h6 text-secondary">💡 Buenas prácticas iniciales</h3>
      <q-separator spaced />
      <ul>
        <li>Usar <code>src/components</code> para organizar componentes reutilizables.</li>
        <li>Configurar rutas con <strong>Vue Router</strong> si la app tendrá varias vistas.</li>
        <li>Usar <strong>Pinia</strong> o <strong>Vuex</strong> para el manejo de estado global.</li>
        <li>Aplicar <strong>linting</strong> (ESLint/Prettier) para mantener el código limpio.</li>
        <li>Guardar los estilos globales en <code>src/assets/styles.css</code>.</li>
      </ul>

      <h3 class="text-h6 text-secondary">📦 Ejemplo de package.json inicial</h3>
      <q-separator spaced />
      <pre>
{
  "name": "nombre-proyecto",
  "version": "0.0.0",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "vue": "^3.4.0"
  },
  "devDependencies": {
    "vite": "^5.0.0"
  }
}
      </pre>

      <q-banner dense class="bg-blue-1 text-primary q-mt-md">
          Listo! Con esto ya tienes la base para comenzar a construir tu aplicación con Vue 3 + Vite.
      </q-banner>
    </q-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const leftDrawerOpen = ref(false)

// Rutas del menú (coinciden con tu router/index.js)
const links = [
  { to: '/', label: '¿Qué es Vue?', icon: 'info' },
  { to: '/requisitos', label: 'Requisitos', icon: 'check_circle' },
  { to: '/creacion-proyecto', label: 'Creación de Proyecto', icon: 'create_new_folder' },
  { to: '/interpolacion', label: 'Interpolación', icon: 'code' },
  { to: '/directivas', label: 'Directivas', icon: 'list' },
  { to: '/options-api', label: 'Options API', icon: 'tune' },
  { to: '/composition-api', label: 'Composition API', icon: 'widgets' },
  { to: '/ciclo-vida', label: 'Ciclo de Vida', icon: 'schedule' },
  { to: '/componentes-importacion', label: 'Componentes: Importación', icon: 'view_module' },
  { to: '/componentizacion-props', label: 'Componentización con Props', icon: 'input' },
  { to: '/quasar-template', label: 'Creación Proyecto Quasar', icon: 'web' },
  { to: '/quasar-instalar', label: 'Instalar Quasar en Proyecto', icon: 'download' },
  { to: '/vue-router', label: 'Vue Router', icon: 'alt_route' },
  { to: '/pinia', label: 'Pinia', icon: 'store' },
  { to: '/pinia-persisted', label: 'Pinia PersistedState', icon: 'save' }
]
</script>

<template>
  <q-layout view="lHh Lpr lFf">
    <!-- Header -->
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-btn flat dense round icon="menu" @click="leftDrawerOpen = !leftDrawerOpen" />
        <q-toolbar-title>📘 Documentación Vue</q-toolbar-title>
      </q-toolbar>
    </q-header>

    <!-- Drawer lateral -->
    <q-drawer v-model="leftDrawerOpen" show-if-above bordered class="bg-grey-1" width="260">
      <q-scroll-area class="fit">
        <q-list padding>
          <q-item-label header class="text-grey-7">Secciones</q-item-label>
          <q-separator spaced />

          <q-item
            v-for="link in links"
            :key="link.to"
            clickable
            v-ripple
            tag="router-link"
            :to="link.to"
            active-class="bg-primary text-white"
          >
            <q-item-section avatar>
              <q-icon :name="link.icon" />
            </q-item-section>
            <q-item-section>{{ link.label }}</q-item-section>
          </q-item>
        </q-list>
      </q-scroll-area>
    </q-drawer>

    <!-- Contenido principal -->
    <q-page-container>
      <q-page padding>
        <router-view />
      </q-page>
    </q-page-container>

    <!-- Footer -->
    <q-footer class="bg-grey-3 text-grey-8">
      <q-toolbar>
        <div class="text-caption">David Castiblanco & Diego Montejo</div>
        <q-space />
        <div class="text-caption">© 2025</div>
      </q-toolbar>
    </q-footer>
  </q-layout>
</template>

<style>
body {
  font-family: 'Inter', system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
}
</style>

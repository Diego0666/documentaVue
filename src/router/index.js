import { createRouter, createWebHistory } from 'vue-router'

// Vistas iniciales
import QueEsVue from '../views/QueEsVue.vue'
import Requisitos from '../views/Requisitos.vue'
import CreacionProyecto from '../views/CreacionProyecto.vue'
import Interpolacion from '../views/Interpolacion.vue'
import Directivas from '../views/Directivas.vue'
import OptionsApi from '../views/OptionsApi.vue'

// Nuevas vistas
import CompositionApi from '../views/CompositionApi.vue'
import CicloVida from '../views/CicloVida.vue'
import ComponentesImportacion from '../views/ComponentesImportacion.vue'
import ComponentizacionProps from '../views/ComponentizacionProps.vue'
import QuasarTemplate from '../views/QuasarTemplate.vue'
import QuasarInstalar from '../views/QuasarInstalar.vue'
import VueRouterDoc from '../views/VueRouter.vue'
import Pinia from '../views/Pinia.vue'
import PiniaPersisted from '../views/PiniaPersisted.vue'

const routes = [
  { path: '/', name: 'QueEsVue', component: QueEsVue },
  { path: '/requisitos', name: 'Requisitos', component: Requisitos },
  { path: '/creacion-proyecto', name: 'CreacionProyecto', component: CreacionProyecto },
  { path: '/interpolacion', name: 'Interpolacion', component: Interpolacion },
  { path: '/directivas', name: 'Directivas', component: Directivas },
  { path: '/options-api', name: 'OptionsApi', component: OptionsApi },
  { path: '/composition-api', name: 'CompositionApi', component: CompositionApi },
  { path: '/ciclo-vida', name: 'CicloVida', component: CicloVida },
  { path: '/componentes-importacion', name: 'ComponentesImportacion', component: ComponentesImportacion },
  { path: '/componentizacion-props', name: 'ComponentizacionProps', component: ComponentizacionProps },
  { path: '/quasar-template', name: 'QuasarTemplate', component: QuasarTemplate },
  { path: '/quasar-instalar', name: 'QuasarInstalar', component: QuasarInstalar },
  { path: '/vue-router', name: 'VueRouterDoc', component: VueRouterDoc },
  { path: '/pinia', name: 'Pinia', component: Pinia },
  { path: '/pinia-persisted', name: 'PiniaPersisted', component: PiniaPersisted }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

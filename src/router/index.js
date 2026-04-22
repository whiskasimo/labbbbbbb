import { createRouter, createWebHistory } from 'vue-router'

import TypesPage from '../views/TypesPage.vue'
import TypeEdit from '../views/TypeEdit.vue'

import PhotographersPage from '../views/PhotographersPage.vue'
import PhotographerEdit from '../views/PhotographerEdit.vue'

const routes = [
    // типы
    { path: '/types', component: TypesPage },
    { path: '/types/add', component: TypeEdit },
    { path: '/types/edit/:id', component: TypeEdit },

    { path: '/photographers', component: PhotographersPage },
    { path: '/photographers/add', component: PhotographerEdit },
    { path: '/photographers/edit/:id', component: PhotographerEdit }
]

export default createRouter({
    history: createWebHistory(),
    routes
})
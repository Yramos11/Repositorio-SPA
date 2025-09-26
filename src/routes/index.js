import { createRouter, createWebHistory } from 'vue-router'
import Sobre from '../views/Sobre.vue'
import Projetos from '../views/Projetos.vue'
import Tecnologias from '../views/Tecnologias.vue'

const routes = [

    { path: "/", component: Sobre },
    { path: "/projetos", component: Projetos},
    { path: "/tecnologias", component: Tecnologias }
]

const router = createRouter({

    history: createWebHistory(),
    routes
})

export default router
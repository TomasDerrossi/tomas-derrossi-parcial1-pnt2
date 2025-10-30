import { createRouter, createWebHistory } from "vue-router";  
import MultipleChoice from "./components/MultipleChoice.vue";
import Conversor from "./components/Conversor.vue";


const routes = [
    { path: '/', redirect: '/multiple' },
    { path: '/multiple', component: MultipleChoice },
    { path: '/conversor', component: Conversor },

    { path: '/:pathmatch(.*)*', redirect: '/multiple' }
];

const router = createRouter({
    history: createWebHistory(),
    routes: routes,
})

export default router;
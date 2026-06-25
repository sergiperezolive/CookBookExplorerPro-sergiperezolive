//  router/index.js
//  ------------------------
//  Sense aquest fitxer, no hi hauria navegació entre pàgines.
//  És l’arxiu que configura totes les rutes de l’aplicació. És a dir:
//  - Defineix quina URL mostra quin component.
//  - És el “GPS” de la teva aplicació Vue.


// Aquí s'activa el sistema de rutes.
// Explicació de la següent línia:
// ····> createRouter:Crea el sistema que decideix quina pàgina s’ha de mostrar segons la URL
// ····> createWebHistory: idefineix com es gestionen les URLs i fa que les URLs siguin (i es mostrin) més netes i modernes.
// ····> from 'vue-router' vol dir que estem important funcionalitats des del paquet/libreria oficial que es diu vue-router
//       Aquesta llibreria o paquet es dins del directori "node_modules" que s'ha instalat dins del projecte
import { createRouter, createWebHistory } from 'vue-router'

// 1. IMPORTEM LES VISTES ----------------------------------------------------
// NOTA: no cambiar el ordre de les vistes. Apareixen notes d'avis a la consola.

    // VISTES NIUADES 
    import RecipeInfo from '../views/recipe/RecipeInfo.vue' 
    import RecipeIngredients from '../views/recipe/RecipeIngredients.vue'
    import RecipeInstructions from '../views/recipe/RecipeInstructions.vue'

    // VISTES PARE
    import HomeView from '../views/HomeView.vue'
    import PlannerView from '../views/PlannerView.vue'
    import RecipeLayout from '../views/RecipeLayout.vue'
    import SearchView from '../views/SearchView.vue'

// 2. CONFIGUREM LES RUTES ---------------------------------------------------
const router = createRouter({
  history: createWebHistory(),
  // history: createWebHistory(import.meta.env.BASE_URL), <······ Anulat per donar errors a la consola
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/search',
      name: 'search',
      component: SearchView
    },
    {
      path: '/planner',
      name: 'planner',
      component: PlannerView
    },
    {
      path: '/recipe/:id', // Aquests dos punts (:id) són un paràmetre dinàmic. Significa que si l'usuari clica a la recepta de pollastre amb ID 52772, la URL serà /recipe/52772/info. Gràcies a això, Vue sabrà quina recepta concreta ha d'anar a buscar a l'API.
      name: 'recipe',
      component: RecipeLayout,

      // Aquí van les subrutes niuades (children) 
            children: [
              {
                path: 'info',
                name: 'recipe-info',
                component: RecipeInfo,
                
              },
              {
                path: 'ingredients',
                name: 'recipe-ingredients',
                component: RecipeIngredients,
                
              },
              {
                path: 'instructions',
                name: 'recipe-instructions',
                component: RecipeInstructions,
                
              }
      ]
    }
  ],
})

export default router

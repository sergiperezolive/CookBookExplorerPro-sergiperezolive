<!--
  VISTA PRINCIPAL — RecipeLayout.vue
  --------------------------------------------
  Aquesta es la pantalla que veiem quan fem clic a una recepta de les que tenim a la cerca.
  Aquesta vista és el "layout"- Representa el contenidor principal de totes les subvistes
  RELACIONADES amb una recepta. S'activa quan l'usuari entra a:

      /recipe/:id
      /recipe/:id/info
      /recipe/:id/ingredients
      /recipe/:id/instructions

  Funció principal:
  - Llegir l'ID de la recepta des de la URL (useRoute).
  - Fer una crida a l'API de TheMealDB per obtenir la recepta completa.
  - Guardar la recepta en l'estat local (meal).
  - Mostrar la capçalera comuna de la recepta:
        · Títol
        · Imatge
        · Botons de navegació interna (Info, Ingredients, Elaboració)
        · Botó per tornar a la cerca
  - Enviar la recepta (meal) a les subvistes mitjançant props.
  - Carregar la subvista corresponent dins del <RouterView>.

  Característiques:
  - És el component PARE de totes les subvistes de recepta.
  - Les subvistes NO fan crides a l'API; només reben la prop "meal".
  - Utilitza v-if per evitar errors mentre la recepta encara no està carregada.
  - Manté una estructura visual unificada per a totes les subvistes.
  - Gestiona la navegació interna entre Info / Ingredients / Elaboració.
  - Fem un FETCH a l'API per obtenir la recepta completa

  Notes:
  - Sense aquest layout, les subvistes no tindrien dades.
  - És el punt central que connecta dades (API), navegació (RouterLink)
    i contingut dinàmic (RouterView).
-->

<template>
    <div class="p-6">
        <div class="p-6 max-w-3xl mx-auto bg-gray-800 text-white min-h-screen rounded-lg">
            <h1 class="text-3xl font-bold mb-4">{{ meal?.strMeal }}</h1>
          
            <!-- IMATGE DELPRODUCTE -->
            <!-- Pas a pas: 
                    * v-if evita errors mientras la recepta encara no està carregada
                    * meal.strMealThumb és una URL com:
                    * https://www.themealdb.com/images/media/meals/llcbn01574260722.jpg 
                    * :alt="meal.strMeal" ens indica el text alternatiu per a la imatge --> 
            <img
            v-if="meal"                      
            :src="meal.strMealThumb"
            :alt="meal.strMeal"
            class="w-full rounded mb-6"
            />
    
            <!-- NAVEGACIÓ INTERNA (els enllaços) -->
            <nav class="flex gap-4 mb-6">

                <!-- Veure informacio -->
                <RouterLink
                    :to="`/recipe/${id}/info`"
                    class="px-3 py-2 rounded bg-yellow-500 hover:bg-yellow-700"
                >
                Info
                </RouterLink>

                <!-- Veure ingredients -->
                <RouterLink 
                    :to="`/recipe/${id}/ingredients`"
                    class="px-3 py-2 rounded bg-yellow-500 hover:bg-yellow-700"
                >
                Ingredients
                </RouterLink>

                <!-- Veure elaboració -->
                <RouterLink
                    :to="`/recipe/${id}/instructions`"
                    class="px-3 py-2 rounded bg-yellow-500 hover:bg-yellow-700"
                >
                Elaboració
                </RouterLink>

                <!-- Botó de tornar una vista anterior -->
                <RouterLink
                    to="/search"
                     class="px-3 py-2 rounded bg-orange-500 hover:bg-orange-700"
                    >
                    ← Tornar
                </RouterLink>

                <!-- <PlannerInputs @add="addToPlanner" /> això l'he anulat temporalment -->
            </nav>

            <!-- Aquí carrguem les subvistes -->
            <div v-if="meal">
                <RouterView :meal="meal" />
            </div>

        </div>
    </div>
</template>

<script setup>
import {ref,onMounted} from 'vue'
import {useRoute} from 'vue-router'
//import PlannerInputs from '../components/PlannerInputs.vue'  ----> això l'he anulat temporalment

const route = useRoute()
const id = route.params.id
const meal = ref(null)

onMounted(async () => {
    const url = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    const response = await fetch(url)
    const data = await response.json()

    meal.value = data.meals[0]
})

// const addToPlanner = ({ day, mealType }) => {
// }  ----> això l'he anulat temporalment

</script>

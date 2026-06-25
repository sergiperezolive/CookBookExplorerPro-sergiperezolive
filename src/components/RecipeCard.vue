<!--
  COMPONENT RecipeCard.vue 
  ------------------------
  Aquest component mostra una graella amb TOTES LES TARGETES on veiem el nom + imatge de la recepta + botó "Veure recepta" + els inputs pel planner + botó "Afegir".

  Funcions principals:
  - Mostrar la imatge, el nom i la categoria de la recepta.
  - Permetre seleccionar un dia i un tipus d'àpat ( 1r plat / 2n plat / postre).
  - Afegir la recepta al planner mitjançant el botó "Afegir".

  Notes:
  - Aquest component és reutilitzat tant a la vista de cerca com a altres pantalles.
  - No guarda estat intern; tota la informació ve per props o per selecció de l’usuari.
-->

<template>
    <!-- FORMATS DE LES TARGETES -->
    <div
    class="bg-gray-800 border border-gray-700 p-4 rounded-lg max-w-sm overflow-hidden shadow hover:shadow-lg transition-shadow transition-transform transform hover:scale-105"
    >

    <!-- Mostra la Imatge -->
     <img
     :src="meal.strMealThumb"
     :alt="meal.strMeal"
     class="w-full h-48 object-cover"
     />

    <!-- Contingut de les targetes -->

        <!-- Aquí es mostra el NOM de la recepta -->
        <div class="pt-4">
            <h3 class="text-lg font-semibold text-white mb-2">
                {{ meal.strMeal }}
            </h3>

            <!-- Quan es selecciona ens porta a la vista de detall de la recepta  -->
            <!-- :to="`/recipe/${meal.idMeal}/info`" ······-> Això és una url dinàmica -->
            <!-- NO necessita @click → perquè RouterLink ja fa la navegació automàticament -->
            <RouterLink
                :to="`/recipe/${meal.idMeal}/info`"
                class="inline-block mt-2 px-3 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded transition-colors"
                >
                Veure recepta
            </RouterLink>

            <!-- INPUTS - CONTROLS DEL PLANNER DINS DE LES TARGETES-->
             <div class="flex items-center mt-3">

                <!-- INPUT - Dia de la setmana  -->
                 <select v-model="selectedDay"
                 class="border rounded px-3 py-2 bg-yellow-200 text-black mr-2">
                    <option value="">Dia</option>
                    <option value="monday">Dilluns</option>
                    <option value="tuesday">Dimarts</option>
                    <option value="wednesday">Dimecres</option>
                    <option value="thursday">Dijous</option>
                    <option value="friday">Divendres</option>
                    <option value="saturday">Dissabte</option>
                    <option value="sunday">Diumenge</option>
                 </select>

                 <!-- INPUT - 1r, 2n o postre de l'àpat -->
                 <select v-model="selectedMealType"
                 class="border rounded px-3 py-2 bg-yellow-200 text-black mr-2 ">
                    <option value="">Menú</option>
                    <option value="breakfast">1r plat</option>
                    <option value="lunch">2n plat</option>
                    <option value="dinner">Postre</option>
                 </select>

                 <!-- Botó d'afegir al planner -->            
                  <button
                    class="bg-yellow-400 text-white px-10 py-2 rounded mr-2 hover:bg-yellow-600 cursor-pointer"
                    @click="plannerStore.assignMeal(selectedDay, selectedMealType, meal)"
                    :disabled="!selectedDay || !selectedMealType"                    
                    >
                    Afegir
                  </button>                                 
             </div>
        </div>
    </div>
</template>

<script setup>
import {ref} from 'vue'
import {usePlannerStore} from '../stores/planner'

defineProps({
    meal: {
        type: Object,
        required: true
    }
})

const plannerStore = usePlannerStore()
const selectedDay = ref('')
const selectedMealType = ref('')

</script>

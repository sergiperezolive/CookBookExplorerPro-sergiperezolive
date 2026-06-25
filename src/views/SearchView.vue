<!--
  VISTA PRINCIPAL SearchView.vue
  ------------------------------
  Aquesta pantalla mostra el cercador de receptes i quan tenim resultats ens MOSTRA UNA GRAELLA amb totes les receptes coincidents amb el terma de cerca.
  Aquesta vista és el cercador de receptes de l'aplicació.

  Funció:
  - Permetre a l'usuari escriure un ingredient o nom de plat.
  - Fer una crida a l'API de TheMealDB per obtenir receptes que coincideixin.
  - Mostrar els resultats en format de targetes (component -> RecipeCard).
  - Gestionar els tres estats possibles de la cerca:
        · Cap cerca feta → "Escriu alguna cosa per cercar."
        · Cerca sense resultats → "No s'han trobat resultats."
        · Resultats trobats → Grid de RecipeCard.
  - Enviar cada recepta individual al component RecipeCard mitjançant PROPS.

  Característiques:
  - Utilitza v-model per sincronitzar el text del camp de cerca.
  - Permet cercar prement Enter o clicant el botó "Cercar".
  - Utilitza FETCH per consultar l'API de TheMealDB. Estem buscant receptes a l’API segons el text que escriu l’usuari. Potser un ingredient o una recpta (per exemple, egg, rice, chicken, beef, etc)
  - Mostra els resultats de manera responsive amb Tailwind (1, 2 o 3 columnes).
  - Manté l'estat de la cerca en variables reactives (query i meals).

  Notes:
  - Aquesta vista NO MOSTRA INFORMACIÓ DETALLADA de receptes; només ÉS UNA LLISTA.
  - La lògica de presentació de cada recepta està delegada a RecipeCard.vue.
  - És una vista principal del router: /search.
-->

<template>
    <div class="px-4 py-6 container mx-auto">
        <h1 class="text-2xl font-bold mb-4 text-yellow-400">Cercador de receptes</h1>

        <!-- input de cerca   -->
        <!-- Clic al deixar anar la tecla (keyup) -->
        <input 
            v-model="query" 
            @keyup.enter="searchMeals" 
            type="text"
            placeholder="Escriu un ingredient o nom de plat..."
            class="w-full p-3 rounded bg-gray-600 text-white border border-gray-700 focus:outline-none focus:border-yellow-400" />

        <!-- Botó de cerca -->
        <button 
            @click="searchMeals"
            class="mt-4 px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded transition-colors">
            Cercar
        </button>

        <!-- Resultats de le cerca -->
        <div class="mt-6">
            <h2 class="text-xl font-semibold mb-2 text-yellow-400">Resultats de la cerca:</h2>

            <div 
                v-if="meals === null" 
                class="text-gray-400">
                Escriu alguna cosa per cercar.
            </div>

            <div v-else-if="meals.length === 0" 
                class="text-gray-400">
                No s'han trobat resultats.
            </div>


            <!-- 
                v-for recorre totes les receptes
                :key assigna un identificador univoc a cada recepta
                :meal passa la recepta a la subvista RecipeCard
            -->
            <div 
                v-else 
                class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <RecipeCard
                    v-for="meal in meals"
                    :key="meal.idMeal"
                    :meal="meal"
                />  
            </div>

            <!-- <ul v-else class="space-y-2">
                <li 
                v-for="meal in meals" 
                :key="meal.idMeal"
                class="p-3 bg-gray-800 rounded border border-gray-700 text-white"
                >                
                {{ meal.strMeal }}    
                </li>
            </ul> -->

        </div>
    </div>

</template>

<script setup>
import RecipeCard from '../components/RecipeCard.vue'   // Importa el component fill RecipeCard.vue per poder-lo utilitar en aquesta vista de cerca
import {ref} from 'vue'                                 // Importa ref per utilitzar variables reactives (query i meals) query → variable reactiva que guarda el text que escriu l’usuari. meals → variable reactiva que guarda els resultats de la cerca. Quan es produeixen canvis a query o meals, Vue actualitza automàticament la interfície.

const query = ref('')                                   // Crea una variable reactiva que guarda el text que escriu l’usuari al cercador. Comença buida (''). Està connectada al <input> gràcies a v-model="query". Quan l’usuari escriu, query.value canvia automàticament. 
const meals = ref(null)                                 // Crea una variable reactiva que guarda els resultats de la cerca. Pot tenir 3 estats, null, buida sense resultats, [ ... ] resultats trobats.
                                                        // Podriem resumir dient que; QUERY es el que diu l'usuari i MEALS es el que diu l'API

// Aquesta funció  Comprova si el camp de cerca està buit. Si està buit, NO fa cap fetch i NO busca res. Reinicia l’estat de la cerca posant meals = null
//  - query.value.trim() --> trim() elimina espais al principi i al final. Per exemple: " " → "" o bé  " pasta " → "pasta". Això evita que l’usuari pugui fer una cerca buida amb espais.
//  - if (!query.value.trim()) Vol dir: “Si el text està buit després de treure espais…” És a dir: No ha escrit res O només ha posat espais O ha esborrat el text
//  - meals.value = null --> Això reinicia l’estat del cercador. Recorda: meals = null → encara no s’ha fet cap cerca | meals = [] → cerca feta però sense resultats | meals = [ ... ] → resultats trobats
//  - return --> atura la funció.
async function searchMeals() {
    if (!query.value.trim()) {
        meals.value = null
        return
    }

    const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query.value}` // preparació de la URL que enciarem a la API. query.value és el text que ha escrit l’usuari
    const response = await fetch(url)                   // Aquí enviem la petició a internet. fetch(url) demana les dades a TheMealDB. await fa que el codi esperi fins que arribi la resposta. response conté la resposta crua (no llegible encara)
    const data = await response.json()                  // Aquí transformem la resposta en un objecte JavaScript --> L’API retorna JSON. Despres, response.json() el converteix en un objecte usable. 
    meals.value = data.meals || []                      // Aquí guardem els resultats de la cerca.Si l’API retorna receptes → meals.value = [ ... ]. Si NO retorna res → meals.value = []. Això permet mostrar: “No s’han trobat resultats” O la graella de targetes (RecipeCard)
}

</script>

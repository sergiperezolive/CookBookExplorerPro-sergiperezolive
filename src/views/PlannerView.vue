<!--
  VISTA PRINCIPAL PlannerView.vue
  -------------------------------
  En aquesta pantalla podem veure les receptes que hem afegit al planificador setmanal amb els apats corresponents de 1r plat, 2n plat i postre.
  Aquesta vista mostra el planificador setmanal complet.

  Funció:
  - Llegir l'estat del planner des del Pinia store (plannerStore).
  - Mostrar, per cada dia de la setmana, els tres àpats disponibles:
        · 1r plat  (anteriorment l'havia anomenat com breakfast)
        · 2n plat  (anteriorment l'havia anomenat com lunch)
        · Postre   (anteriorment l'havia anomenat com dinner)
  - Mostrar el nom de la recepta assignada a cada àpat o un guió (—) si està buit.
  - Permetre eliminar un àpat concret mitjançant els botons "Eliminar",
    que criden directament l'acció removeMeal(day, mealType) del store.

  Característiques:
  - És una vista 100% reactiva: qualsevol canvi al store es reflecteix automàticament.
  - No fa cap crida a l'API ni gestiona dades pròpies; només llegeix i modifica el store.
  - Utilitza v-for per recórrer tots els dies del planner.
  - Utilitza optional chaining (?.) per evitar errors si un àpat és null.

  Notes:
  - Aquesta vista és la representació visual del contingut del planificador.
  - La lògica de negoci (assignar, eliminar, netejar) està tota al store planner.js.
-->

<template>
  <div class="p-6 text-white">
    <h1 class="text-3xl font-bold mb-6">Planner setmanal</h1>

    <!-- 
    1. Recorre tots els dies del planner. 
    2. Per cada dia obtenim els àpats
    3. Generem un div per a cada dia amb el seu contingut
    4. Assignem una key amb el nom del dia. Aixó es important per a vue perque:
       Cada element generat pel v-for ha de tenir una clau única.” 
    -->
    <div v-for="(meals, day) in plannerStore.planner" :key="day" class="mb-6">

      <!-- Nom del dia -->
      <h2 class="text-xl font-semibold capitalize mb-2">
        {{ day }}
      </h2>

      <!-- PRIMER PLAT -->
      <p class="pb-2">
        <button v-if="meals.breakfast" class="ml-2 bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded text-sm"
          @click="plannerStore.removeMeal(day, 'breakfast')">
          Eliminar
        </button>

        <strong> 1r plat: </strong>
        <!-- 
        Aquesta línia d'abais es important:
          Mostra el nom del plat si existeix.  
          Si no existeix, mostra un guió “—”.  
          I evita errors si meals.breakfast és null. 
        -->
        {{ meals.breakfast?.strMeal || "—" }} 
      </p>

      <!-- SEGON PLAT -->
      <p class="pb-2">
        <button v-if="meals.lunch" class="ml-2 bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded text-sm"
          @click="plannerStore.removeMeal(day, 'lunch')">
          Eliminar
        </button>

        <strong> 2n plat: </strong>
        {{ meals.lunch?.strMeal || "—" }}
      </p>

      <!-- POSTRE -->
      <p class="pb-2">
        <button v-if="meals.dinner" class="ml-2 bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded text-sm"
          @click="plannerStore.removeMeal(day, 'dinner')">
          Eliminar
        </button>

        <strong> Postre: </strong>
        {{ meals.dinner?.strMeal || "—" }}
      </p>

      <hr class="my-4 border-gray-700" />
    </div>
  </div>
</template>

<script setup>
import { usePlannerStore } from '@/stores/planner'

const plannerStore = usePlannerStore()
</script>

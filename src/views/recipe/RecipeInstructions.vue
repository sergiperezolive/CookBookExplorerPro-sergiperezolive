<!--
  VISTA NIUADA (subvista) RecipeInstructions.vue 
  ----------------------------------------------
  Aquesta vista niuada es la que veiem quan fem clic al botó "Elaboració" de la recepta.
  És una vista niuada (subvista) que forma part del conjunt de pantalles de recepta:
        /recipe/:id/info
        /recipe/:id/ingredients  
        /recipe/:id/instructions ····· ← AQUESTA
  
  Dins de views/recipe/ tenim les vistes niuades, que formen part d’un LAYOUT comú (RecipeLayout.vue).
  La paraula LAYOUT es refereix a l'estructura base o plantilla común d'una vista. 
  Encara que RecipeInfo.vue és una vista, sempre es mostra dins del layout de recepta.
  
  Aquesta vista només mostra les INSTRUCCIONS de la recepta que el pare (RecipeLayout.vue) li passa com a prop.
-->

<template>
  <div v-if="meal" class="text-yellow-400"> <!-- Es per evitar errors: Evita que Vue intenti accedir a meal.strInstructions abans que meal existeixi.-->
    <h2 class="text-2xl font-bold mb-4">Instruccions</h2>
    <p class="whitespace-pre-line"> <!-- Manté els salts de línia originals per respectar el format que ve de la API --->
      {{ meal.strInstructions }} <!-- Mostra el text complet de les einstruccions que venende la API -->
    </p>
  </div>
</template>


<script setup>
defineProps({
    meal: Object
})
</script>

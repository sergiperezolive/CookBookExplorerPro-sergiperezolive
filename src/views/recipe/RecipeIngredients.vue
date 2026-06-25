<!--
  VISTA NIUADA (subvista) RecipeIngredientsvue
  --------------------------------------------
  Aquesta vista niuada es la que veiem quan fem clic al botó "Ingredients" de la recepta.
  És una vista niuada (subvista) que forma part del conjunt de pantalles de recepta:
        /recipe/:id/info
        /recipe/:id/ingredients ······ ← AQUESTA
        /recipe/:id/instructions

  Dins de views/recipe/ tenim les vistes niuades, que formen part d’un LAYOUT comú (RecipeLayout.vue).
  La paraula LAYOUT es refereix a l'estructura base o plantilla común d'una vista. 
  Encara que RecipeInfo.vue és una vista, sempre es mostra dins del layout de recepta.

  Aquesta subvista només mostra els INGREDIENTS de la recepta que el pare (RecipeLayout.vue) li passa com a prop.
-->

<template>
  <!-- Només mostra el contingut si meal existeix (evita errors mentre es carrega l’API) -->
  <div v-if="meal" class="text-yellow-400"> <!-- Es per evitar errors: Evita que Vue intenti accedir a meal.strInstructions abans que meal existeixi.-->
    <h2 class="text-2xl font-bold mb-4">Ingredients</h2>

    <!-- Llista d'ingredients amb ul + li -->
    <ul class="list-disc pl-6">
      <li v-for="n in 20" :key="n" v-show="meal[`strIngredient${n}`]"> <!-- Mostra la llista dels primers 20 ingredients (la api només en té 20) -->
        {{ meal[`strIngredient${n}`] }} - {{ meal[`strMeasure${n}`] }} <!-- Mostra l'ingredient i la quantitat -->
      </li>
    </ul>
  </div>
</template>

<script setup>
defineProps({
    meal: Object
})  
</script>

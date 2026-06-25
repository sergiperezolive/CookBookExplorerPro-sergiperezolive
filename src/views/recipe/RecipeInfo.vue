<!--
  VISTA NIUADA (subvista) RecipeInfo.vue 
  --------------------------------------
  Aquesta vista niuada es la que veiem quan fem clic al botó "Info" de la recepta.
  És una vista niuada (subvista) que forma part del conjunt de pantalles de recepta:
      /recipe/:id/info ··············· ← AQUESTA
      /recipe/:id/ingredients  
      /recipe/:id/instructions   

  Dins de views/recipe/ tenim les vistes niuades, que formen part d’un LAYOUT comú (RecipeLayout.vue).
  La paraula LAYOUT es refereix a l'estructura base o plantilla común d'una vista. 
  Encara que RecipeInfo.vue és una vista, sempre es mostra dins del layout de recepta. 

  Qué fa aquesta vista?
    - Mostra informació bàsica de la recepta: Categoria, Origen
    - Però només quan meal existeix. Per això tenim un condicional: <div v-if="meal">
-->

<template>
  <div v-if="meal">  <!-- Es per evitar errors: Evita que Vue intenti accedir a meal.strInstructions abans que meal existeixi.-->
    <h2 class="text-2xl font-bold mb-4">Informació</h2>
    <p><strong>Categoria:</strong> {{ meal.strCategory }}</p>
    <p><strong>Origen:</strong> {{ meal.strArea }}</p>
  </div>
</template>

<script setup>
defineProps({ 
    meal: Object  // Declara que aquest component rep una prop que es diu meal, que surt del COMPONENT PARE RecipeLayout.vue
})                // En resum: Aquest component rep una PROP que es diu meal i és un objecte.
                  // Recorem: PROP es la comunicació que surt del pare i va al fill. PROP = del pare → al fill
</script>

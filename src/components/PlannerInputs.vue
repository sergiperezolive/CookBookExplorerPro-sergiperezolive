<!--
  COMPONENT PlannerInputs.vue
  ---------------------------
  NO IMPLEMENTAT
  Component creat per permetre seleccionar un dia i un tipus d'àpat
  i enviar aquesta informació al component pare mitjançant un event "add".

  Actualment NO s'utilitza en la versió final del planner.
  Es manté al projecte per documentació i per possibles ampliacions
  futures de l'exercici del planificador (cal repassar aquest codi
  si es vol utilitzar).
-->

<template>
    <div class="flex gap-4 items-center mt-4">
        <!-- Selecció del dia -->
        <select v-model="selectedDay" class="text-black px-2 py-1 rounded">
            <option disabled value="">Dia</option>
            <option>Dilluns</option>
            <option>Dimarts</option>
            <option>Dimecres</option>
            <option>Dijous</option>
            <option>Divendres</option>
            <option>Dissabte</option>
            <option>Diumenge</option>
        </select>

        <!-- Selecció del tipus d'àpat -->
        <select v-model="selectedMealType" class="text-black px-2 py-1 rounded">
            <option disabled value="">Àpat</option>
            <option>1r plat: </option>
            <option>2n plat: </option>
            <option>Postre: </option>
        </select>

        <!-- Botó d'afegir -->
        <button @click="emitAdd" class="px-3 py-1 bg-yellow-500 hover:bg-yellow-600 rounded text-black">
            Afegir
        </button>
    </div>
</template>

<script setup>
import { ref } from 'vue'

// Estat intern del component
const selectedDay = ref('')
const selectedMealType = ref('')

// Definim l'event que el component emetrà
const emit = defineEmits(['add'])

// Funció que envia les dades al component pare
const emitAdd = () => {
    if (!selectedDay.value || !selectedMealType.value) return

    emit('add', {
        day: selectedDay.value,
        mealType: selectedMealType.value
    })

    // Opcional: reiniciar els selects
    selectedDay.value = ''
    selectedMealType.value = ''
}
</script>

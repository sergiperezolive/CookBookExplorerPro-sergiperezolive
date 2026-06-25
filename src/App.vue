<!-- 
   App.vue 
   ------------------------ 
   Component arrel de tota l’aplicació.

   Funció principal:
   - Conté l’estructura base de la interfície.
   - Mostra el Navbar a totes les pàgines (menys a la inicial -HomeView.vue-).
   - Inclou <RouterView>, que és on Vue Router carrega automàticament cada vista segons la ruta actual.

   Notes:
   - App.vue no té lògica pròpia; només organitza els components principals i serveix com a punt d’entrada visual de l’app.
   - Tot el contingut de les diferents pantalles (cerca, recepta, planner, etc.) es mostren dins del <RouterView>.
-->

<template>
  <div class="min-h-screen bg-gray-900">

    <!-- Aquí diem que volem Navbar a totes les vistes -->
    <!-- <Navbar /> ·····> Línia originsl anul·lada perque ja no es necessaria desprès del canvi més avall -->
    <!-- Si la ruta actual no es la de l'inici no mostrar el navbar -->
    <Navbar v-if="$route.path !== '/'" /> <!-- Aixó vol dir que només es mostra NAVBAR si la ruta no es el directori arrel (/) -->

    <!-- Aqué és on diem que les vistes están enllaçades al router view. És on es mostra tot el contingut de les diferents pantalles (cerca, recepta, planner, etc.) --> 
    <router-view />
  
  </div>

</template>

<!--
  Aquí importem el component Navbar perquè es pugui utilitzar  dins del template d'App.vue. 
  En <script SETUP> no cal registrar-lo manualment: només importarlo ja el fa disponible.
  Amb el sistema clàssic haviem de fer: export default { components: { Navbar } }. Amb SETUP no cal fer-ho.
-->

<script setup>
import Navbar from './components/Navbar.vue';
</script>

<!--
  VISTA PRINCIPAL HomeView.vue
  ----------------------------
  Aquesta pantalla es la primera que es mostra al entrar a l'aplicació.
  És la pàgina inicial de l'aplicació.

  Funció:
  - Mostrar una portada visual amb imatge de fons i capa fosca.
  - Presentar el títol principal del projecte: "Planificador d'àpats".
  - Guiar l'usuari cap a la cerca de receptes mitjançant un botó destacat.
  - Actuar com a punt d'entrada a l'aplicació abans d'accedir a /search.

  Notes:
  - La imatge de fons es carrega des d'assets i s'aplica via :style.
  - La capa negra semitransparent millora la llegibilitat del text.
  - Aquesta vista no té lògica interna; només mostra contingut estàtic.
-->



<template>
    <div class="bg-cover bg-center bg-no-repeat min-h-screen relative" :style="{ backgroundImage: `url(${img1})` }">
        <div class="absolute inset-0 bg-black/60"></div>

        <div class="relative z-10 flex flex-col items-center justify-center text-center min-h-screen text-white">
            <h1 class="text-6xl font-bold mb-4">Planificador d'àpats</h1>
            <h3 class="text-3xl mb-2">Cerca la teva recepta preferida</h3>
            <p>Fes clic a <strong>"Cercar"</strong></p>
            <RouterLink to="/search"
                class="mt-6 px-6 py-3 bg-yellow-400 hover:bg-yellow-600 text-white text-lg font-semibold rounded-lg shadow-lg transition">
                Cercar
            </RouterLink>
        </div>
    </div>
</template>


<script setup>
// Fem servir @ peque el simbol de l'arroba sempre apunta a la carpeta "/src" independentment d'on estigui el fitxer actual.
import img1 from '@/assets/images/img2.jpg'
</script>

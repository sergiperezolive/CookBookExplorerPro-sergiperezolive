<!-- 
   COMPONENT NavBar.vue
   ----------------------
   Aquest component es el que es veu a la part superior de la pantalla i mostra els links de navegació.
   Aquest component representa la barra de navegació de l'aplicació, que inclou 
   l'enllaç a les vistes de l'inici, cerca i planificador. Es present a totes les 
   vistes menys a la inicial. Aixó ho he resolt des de App.vue, en la línia següent:
   <Navbar v-if="$route.path !== '/'" />
 -->

<template>
    <nav class="bg-gray-1000 text-white p-4 shadow-md">
        <div class="container mx-auto flex justify-between items-center">

            <!-- Títol de l'aplicació -->
            <RouterLink 
                to="/" 
                class="text-2xl font-bold italic underline tracking-wider text-yellow-400">
                Cook Book Explorer Pro
            </RouterLink>

            <!-- Enllaços -->
             <div class="space-x-4">
                <RouterLink
                    to="/"
                    class="text-xl hover:text-yellow-400 transition-colors"      
                    >
                    Inici
                </RouterLink>

                <RouterLink
                    to="/search"
                    class="text-xl hover:text-yellow-400 transition-colors"                    
                    >
                    Cercar
                </RouterLink>

                <RouterLink
                    to="/planner"
                    class="text-xl hover:text-yellow-400 transition-colors"
                    >
                    Planificador
                </RouterLink>            
             </div>       
        </div>
    </nav>
</template>

<script>

// Això només dona un nom intern al component.
//No fa cap lògica, no executa res, no importa res, no exporta funcions…
//Només diu:
//“Aquest component es diu Navbar”.

export default {
    name: 'Navbar'
}
</script>

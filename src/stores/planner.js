//  stores/planner.js
//  ------------------------
//  Això és el PLANNERSTORE.
//  Aquí definim tota la lògica del planificador setmanal.
//
//  Funció principal:
//  - Gestionar l'estat del planner (esmorzar, dinar i sopar de cada dia).
//  - Guardar quina recepta està assignada a cada àpat.
//  - Proporcionar getters per consultar l'estat (dies plens, dies buits, etc.).
//  - Incloure accions per modificar el planner:
//        assignMeal()  → assignar una recepta a un dia i àpat
//        removeMeal()  → eliminar una recepta concreta
//        clearDay()    → buidar tots els àpats d’un dia
//        clearAll()    → reiniciar tot el planner
//
//  Notes:
//  - Aquest store és global: qualsevol component pot llegir o modificar el planner.
//  - L'estat està organitzat per dies de la setmana, i cada dia té 3 àpats.
//  - És el punt central de tota la lògica del planificador.
//  - Aquest store utilitza la llibreria PINIA per gestionar l'estat gloval.
//  - Els GUETTERS i ACTIONS s'han creat per facilitar la manipulació del planner.

import { defineStore } from 'pinia'

// Este archivo define un store de Pinia llamado usePlannerStore (user + Planner + Store = userPlannerStore) que tiene un estado planner con las propiedades de los 7 días de la semana y la comida del dia. Las propiedades están inicializadas como null, lo que significa que no hay recetas asignadas inicialmente.

export const usePlannerStore = defineStore('planner', {
  state: () => ({
    planner:{
      monday:       {breakfast: null, lunch: null, dinner: null},
      tuesday:      {breakfast: null, lunch: null, dinner: null},
      wednesday:    {breakfast: null, lunch: null, dinner: null},
      thursday:     {breakfast: null, lunch: null, dinner: null},
      friday:       {breakfast: null, lunch: null, dinner: null},
      saturday:     {breakfast: null, lunch: null, dinner: null},
      sunday:       {breakfast: null, lunch: null, dinner: null}
    }
  }),

// El store también tiene dos getters:
// 1- plannedDays: Devuelve el número de días que tienen una receta asignada.
// 2- emptyDays: Devuelve los días que aún no tienen una receta asignada.
getters:{
  // Total de apats plantejats
  plannerDays: state => {
    return Object.values(state.planner)
      .flatMap(day => Object.values(day))
      .filter(meal => meal !== null)
      .length 
  },
  // Total d'apats buits
  emptyDays: state => {
    return Object.values(state.planner)
      .flatMap(day => Object.values(day))
      .filter(meal => meal === null)
      .length
  } 
},

  //-------------------Inici codi anul·lat per plantejament un inicial que de moment ja no és vàlit ----------------------------------------------
  //getters: {
  //   plannerDays: state => 
  //     Object.values(state.planner).filter(day => day !== null).length, // Això retorna un array amb els valors i després els filtrem
  //     emptyDays: state =>
  //     Object.keys(state.planner).filter(day => state.planner[day] === null)
  // },
  //-------------------Final  codi anul·lat per plantejament un inicial que de moment ja no és vàlit ----------------------------------------------

  
  // El store tambié té tres accions:
  // 1- assignMeal: Asigna una recepta a un dia concret. Si el dia es buit s'assigna la recepta. Si el dia ja té una recepta, es reemplaza amb la nueva recepta.
  // 2- removeMeal: Elimina la recepta assignada a un dia.
  // 3- clearPlanner: buida completamente el planner i estableix totes les propietas en null.
  actions: {
    assignMeal(day, mealType, meal) {
      this.planner[day][mealType] = meal
    },
    removeMeal(day, mealType) {
      this.planner[day][mealType] = null
    },
    clearPlanner() {
      Object.keys(this.planner).forEach(day => {
        this.planner[day].breakfast = null
        this.planner[day].lunch = null
        this.planner[day].dinner = null
      })
    }
  }
})

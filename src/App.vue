<template>
  <div class ="container-fluid mt-3">
    <div class ="card">
      <div class ="card-header">
        <header>
          <h1>Parcial Tomas Derrossi</h1>
          <h2>COMPONENTE PRINCIPAL</h2>
        </header>
      </div>

      <div class ="card-body">
        <main>
          <Navbar> </Navbar>
          <RouterView></RouterView>
          
        </main>
     </div>
    </div>
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue';
export default {
  name: 'App',

  components: {
    Navbar,
  },

}
</script>
  
<style scoped>
  .card-header {
     background-color: #ffe600ff;
      color: black;
  }
</style>

<template>
  <nav class="navbar navbar-expand-md navbar-light bg-light">
    <RouterLink class="navbar-brand" to="/">Inicio</RouterLink>
    <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav"
      aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav">
       
        <li class="nav-item">
          <RouterLink class="nav-link" to="/multiple">Multiple Choice</RouterLink>
        </li>

        <li class="nav-item">
          <RouterLink class="nav-link" to="/conversor">Conversor</RouterLink>
        </li>

      </ul>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'Navbar',
}
</script>

<style scoped>
.card-header {
  background-color: #03461fff;
  color: #ffffffff;
}
</style>
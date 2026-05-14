<script setup lang="ts"></script>

<template>
  <div class="wrapper">
    <v-card class="page card">
      <h1 class="text-center">Página no encontrada</h1>
      <hr class="rule" />
      <div class="text-center">
        <RouterLink to="/diario">Volver al inicio</RouterLink>
      </div>
    </v-card>
  </div>
</template>

<style scoped>
.wrapper {
  min-height: 100vh;
  display: grid;
  place-items: center;
}
.card {
  max-width: 480px;
}
.text-center {
  text-align: center;
}
</style>

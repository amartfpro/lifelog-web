<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore();
const email = ref('');
const sent = ref(false);
const loading = ref(false);

async function onSubmit() {
  loading.value = true;
  try {
    await auth.requestPasswordReset(email.value);
    sent.value = true;
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="wrapper">
    <v-card class="page card">
      <h1 class="display text-center">Recuperar contraseña</h1>
      <hr class="rule" />
      <v-form v-if="!sent" @submit.prevent="onSubmit">
        <v-text-field v-model="email" label="Email" type="email" required />
        <v-btn type="submit" :loading="loading" block color="primary" variant="tonal">
          Enviar enlace
        </v-btn>
      </v-form>
      <p v-else class="text-center" style="font-size: 24px;">
        Si el email existe, recibirás un enlace para restablecer la contraseña.
      </p>
      <hr class="rule" />
      <div class="text-center">
        <RouterLink to="/login">Volver a iniciar sesión</RouterLink>
      </div>
    </v-card>
  </div>
</template>

<style scoped>
.wrapper {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: var(--space-5);
}
.card {
  width: 100%;
  max-width: 420px;
}
.text-center {
  text-align: center;
}
</style>

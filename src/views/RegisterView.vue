<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore();
const email = ref('');
const password = ref('');
const confirm = ref('');
const loading = ref(false);
const ok = ref(false);
const errorMessage = ref<string | null>(null);

async function onSubmit() {
  errorMessage.value = null;
  if (password.value !== confirm.value) {
    errorMessage.value = 'Las contraseñas no coinciden';
    return;
  }
  loading.value = true;
  try {
    await auth.register(email.value, password.value);
    ok.value = true;
  } catch (e) {
    errorMessage.value = 'No se ha podido crear la cuenta';
    console.error(e);
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="wrapper">
    <v-card class="page card">
      <h1 class="display text-center">Crear cuenta</h1>
      <hr class="rule" />
      <v-form v-if="!ok" @submit.prevent="onSubmit">
        <v-text-field v-model="email" label="Email" type="email" required />
        <v-text-field v-model="password" label="Contraseña" type="password" required />
        <v-text-field v-model="confirm" label="Confirmar contraseña" type="password" required />
        <v-alert v-if="errorMessage" type="error" variant="tonal" density="compact" class="mb-3">
          {{ errorMessage }}
        </v-alert>
        <v-btn type="submit" :loading="loading" block color="primary" variant="tonal">
          Crear cuenta
        </v-btn>
      </v-form>
      <p v-else class="text-center" style="font-size: 24px;">
        Te hemos enviado un email para confirmar la cuenta.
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

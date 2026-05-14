<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const auth = useAuthStore();

const email = ref('');
const password = ref('');
const loading = ref(false);
const errorMessage = ref<string | null>(null);

async function onSubmit() {
  loading.value = true;
  errorMessage.value = null;
  try {
    await auth.login(email.value, password.value);
    await router.push({ name: 'diario' });
  } catch (e) {
    errorMessage.value = 'Email o contraseña incorrectos';
    console.error(e);
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="login-wrapper">
    <v-card class="page login-card">
      <h1 class="display text-center">Lifelog</h1>
      <p class="text-center" style="color: var(--ink-faded); font-size: 22px;">
        Tu libreta personal
      </p>
      <hr class="rule" />
      <v-form @submit.prevent="onSubmit">
        <v-text-field v-model="email" label="Email" type="email" autocomplete="email" required />
        <v-text-field
          v-model="password"
          label="Contraseña"
          type="password"
          autocomplete="current-password"
          required
        />
        <v-alert v-if="errorMessage" type="error" variant="tonal" density="compact" class="mb-3">
          {{ errorMessage }}
        </v-alert>
        <v-btn type="submit" :loading="loading" block color="primary" variant="tonal">
          Entrar
        </v-btn>
      </v-form>
      <div class="text-center" style="margin-top: var(--space-4);">
        <RouterLink to="/olvide-contrasena" style="color: var(--ink-faded);">
          ¿Olvidaste tu contraseña?
        </RouterLink>
      </div>
      <hr class="rule" />
      <div class="text-center">
        <v-btn variant="outlined" :to="{ name: 'register' }">Crear cuenta</v-btn>
      </div>
    </v-card>
  </div>
</template>

<style scoped>
.login-wrapper {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: var(--space-5);
}
.login-card {
  width: 100%;
  max-width: 420px;
}
.text-center {
  text-align: center;
}
</style>

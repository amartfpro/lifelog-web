<script setup lang="ts">
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';

const auth = useAuthStore();
const router = useRouter();

async function logout() {
  await auth.logout();
  await router.push({ name: 'login' });
}
</script>

<template>
  <div class="page" style="min-height: 100vh; margin: var(--space-5); max-width: 720px;">
    <h1>Configuración</h1>
    <hr class="rule" />
    <p style="color: var(--ink-trace);">
      Pantalla de configuración. <em>Pendiente (fase 8).</em>
    </p>
    <hr class="rule" />
    <v-btn variant="outlined" @click="logout">Cerrar sesión</v-btn>
  </div>
</template>

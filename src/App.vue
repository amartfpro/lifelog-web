<script setup lang="ts">
import { onMounted } from 'vue';
import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore();

onMounted(async () => {
  await auth.initialize();
});
</script>

<template>
  <v-app>
    <v-main>
      <RouterView v-slot="{ Component }">
        <transition name="page-flip" mode="out-in">
          <component :is="Component" />
        </transition>
      </RouterView>
    </v-main>
  </v-app>
</template>

<style>
.page-flip-enter-active,
.page-flip-leave-active {
  transition:
    transform 280ms cubic-bezier(0.4, 0, 0.2, 1),
    opacity 200ms ease;
}
.page-flip-enter-from {
  transform: translateX(40px);
  opacity: 0;
}
.page-flip-leave-to {
  transform: translateX(-40px);
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .page-flip-enter-active,
  .page-flip-leave-active {
    transition-duration: 80ms;
  }
  .page-flip-enter-from,
  .page-flip-leave-to {
    transform: none;
  }
}
</style>

<script setup lang="ts">
import { computed } from 'vue';
import { useUiStore } from '@/stores/ui';
import dayjs from 'dayjs';

const ui = useUiStore();
const monthName = computed(() =>
  dayjs(new Date(ui.year, ui.month - 1, 1)).format('MMMM YYYY'),
);
</script>

<template>
  <div class="page" style="min-height: 100vh; margin: var(--space-5);">
    <h1>Hábitos · {{ monthName }}</h1>
    <hr class="rule" />
    <p style="color: var(--ink-trace);">
      Aquí irá la tabla 10×N + gráfica de puntos del mes. <em>Pendiente (fase 8).</em>
    </p>
  </div>
</template>

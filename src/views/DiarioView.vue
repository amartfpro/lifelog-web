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
    <h1>Diario · {{ monthName }}</h1>
    <hr class="rule" />
    <p style="color: var(--ink-faded); font-style: italic;">
      Un momento, un aprendizaje, algo feliz, algo triste…
    </p>
    <hr class="rule" />
    <p style="color: var(--ink-trace);">
      Aquí irá la tabla mensual de entradas. <em>Pendiente de implementar (fase 8).</em>
    </p>
  </div>
</template>

import { defineStore } from 'pinia';
import { computed, ref, watch } from 'vue';
import { useTheme } from 'vuetify';
import { usePreferredDark } from '@vueuse/core';

export type ThemeChoice = 'paper' | 'cuero' | 'auto';

export const useUiStore = defineStore('ui', () => {
  const themeChoice = ref<ThemeChoice>('auto');
  const now = new Date();
  const year = ref(now.getFullYear());
  const month = ref(now.getMonth() + 1); // 1-12

  const prefersDark = usePreferredDark();

  const effectiveTheme = computed<'paper' | 'cuero'>(() => {
    if (themeChoice.value === 'auto') return prefersDark.value ? 'cuero' : 'paper';
    return themeChoice.value;
  });

  function applyTheme(vuetifyTheme: ReturnType<typeof useTheme>) {
    watch(
      effectiveTheme,
      (t) => {
        vuetifyTheme.global.name.value = t;
      },
      { immediate: true },
    );
  }

  function setTheme(choice: ThemeChoice) {
    themeChoice.value = choice;
  }

  function goToCurrentMonth() {
    const today = new Date();
    year.value = today.getFullYear();
    month.value = today.getMonth() + 1;
  }

  function goToPreviousMonth() {
    if (month.value === 1) {
      month.value = 12;
      year.value -= 1;
    } else {
      month.value -= 1;
    }
  }

  function goToNextMonth() {
    const today = new Date();
    const candidateYear = month.value === 12 ? year.value + 1 : year.value;
    const candidateMonth = month.value === 12 ? 1 : month.value + 1;
    // Bloquea ir a meses futuros respecto al actual.
    if (
      candidateYear > today.getFullYear() ||
      (candidateYear === today.getFullYear() && candidateMonth > today.getMonth() + 1)
    ) {
      return;
    }
    month.value = candidateMonth;
    year.value = candidateYear;
  }

  return {
    themeChoice,
    effectiveTheme,
    year,
    month,
    applyTheme,
    setTheme,
    goToCurrentMonth,
    goToPreviousMonth,
    goToNextMonth,
  };
});

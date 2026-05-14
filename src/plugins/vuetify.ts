import 'vuetify/styles';
import { createVuetify } from 'vuetify';
import { aliases, mdi } from 'vuetify/iconsets/mdi';

// Tema "Papel" (claro). Ver docs/04-design.md §2.1.
const paper = {
  dark: false,
  colors: {
    background: '#2A1E13',
    surface: '#F4EEDF',
    'surface-bright': '#FBF7EC',
    primary: '#15110C',
    secondary: '#5C4D3D',
    error: '#B5462E',
    warning: '#B5462E',
    info: '#15110C',
    success: '#3D6A2E',
    'on-background': '#F4EEDF',
    'on-surface': '#15110C',
    'on-primary': '#F4EEDF',
  },
};

// Tema "Cuero" (oscuro)
const cuero = {
  dark: true,
  colors: {
    background: '#0C0805',
    surface: '#1E140C',
    'surface-bright': '#2E2114',
    primary: '#F0E6D2',
    secondary: '#B8A988',
    error: '#D86A4F',
    warning: '#D86A4F',
    info: '#F0E6D2',
    success: '#9DBE7C',
    'on-background': '#F0E6D2',
    'on-surface': '#F0E6D2',
    'on-primary': '#1E140C',
  },
};

export const vuetify = createVuetify({
  theme: {
    defaultTheme: 'paper',
    themes: { paper, cuero },
  },
  icons: { defaultSet: 'mdi', aliases, sets: { mdi } },
  defaults: {
    VBtn: {
      rounded: 'md',
      class: 'text-none lifelog-script',
      style: 'font-size: 22px;',
    },
    VCard: { rounded: 'md', elevation: 0 },
    VTextField: { variant: 'underlined', density: 'comfortable' },
    VTextarea: { variant: 'plain', density: 'comfortable' },
  },
});

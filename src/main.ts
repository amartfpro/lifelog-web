import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { VueQueryPlugin } from '@tanstack/vue-query';
import dayjs from 'dayjs';
import 'dayjs/locale/es';
import App from './App.vue';
import router from './router';
import { vuetify } from './plugins/vuetify';
import { queryClient } from './plugins/query';

import '@mdi/font/css/materialdesignicons.css';
import './styles/reset.css';
import './styles/tokens.css';
import './styles/fonts.css';
import './styles/glass.css';

dayjs.locale('es');

const app = createApp(App);

app.use(createPinia());
app.use(router);
app.use(vuetify);
app.use(VueQueryPlugin, { queryClient });

app.mount('#app');

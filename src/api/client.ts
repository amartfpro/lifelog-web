import axios, { type AxiosInstance } from 'axios';
import { supabase } from '@/plugins/supabase';

const baseURL = `${import.meta.env.VITE_API_URL}/v1`;

export const client: AxiosInstance = axios.create({ baseURL, timeout: 15_000 });

client.interceptors.request.use(async (config) => {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (token) {
    config.headers.set('Authorization', `Bearer ${token}`);
  }
  return config;
});

client.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      // Posible sesión expirada; supabase-js intenta refresh automático.
      // Si vuelve a fallar, el router redirige a /login.
    }
    return Promise.reject(error);
  },
);

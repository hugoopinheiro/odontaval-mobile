import axios from "axios";
import * as SecureStore from "expo-secure-store";

// ─── Variáveis de ambiente ────────────────────────────────────────────────────
// Definidas no arquivo .env na raiz do projeto
// Prefixo EXPO_PUBLIC_ é obrigatório para que o Expo exponha ao bundle

const API_URL = process.env.EXPO_PUBLIC_API_URL;
const API_KEY = process.env.EXPO_PUBLIC_API_KEY;

if (!API_URL) {
  throw new Error(
    "EXPO_PUBLIC_API_URL não definida. Verifique o arquivo .env na raiz do projeto."
  );
}

if (!API_KEY) {
  throw new Error(
    "EXPO_PUBLIC_API_KEY não definida. Verifique o arquivo .env na raiz do projeto."
  );
}

export const BASE_URL = API_URL;

// ─── Instância Axios ──────────────────────────────────────────────────────────

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// ─── Request interceptor — anexa JWT + x-api-key ─────────────────────────────

api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync("odontaval_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  // x-api-key exigido pelo backend em todas as requisições
  config.headers["x-api-key"] = API_KEY;
  return config;
});

// ─── Response interceptor — trata 401 globalmente ────────────────────────────

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await SecureStore.deleteItemAsync("odontaval_token");
      await SecureStore.deleteItemAsync("odontaval_user");
    }
    return Promise.reject(error);
  }
);
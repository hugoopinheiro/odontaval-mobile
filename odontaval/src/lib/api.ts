import axios from "axios";
import * as SecureStore from "expo-secure-store";

export const BASE_URL = "http://192.168.12.19:8081";

// x-api-key required on login endpoint per spec
export const API_KEY = "password";

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor — attach JWT token + x-api-key
api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync("odontaval_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  // Always send x-api-key (required on auth endpoints per spec)
  config.headers["x-api-key"] = API_KEY;
  return config;
});

// Response interceptor — global 401 handling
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

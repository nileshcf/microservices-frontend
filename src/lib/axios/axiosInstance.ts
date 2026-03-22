/**
 * Axios Instance — Infrastructure Layer
 *
 * Responsibilities:
 *  1. Set baseURL from environment config.
 *  2. REQUEST interceptor: attach `Authorization: Bearer <token>` if a JWT
 *     is present in storage — equivalent to a Spring Security filter but on
 *     the client side.
 *  3. RESPONSE interceptor: on 401, attempt a token refresh once; on failure,
 *     clear credentials and redirect to /login.
 *
 * This file is the ONLY place Axios is configured. All feature-level API
 * modules import `apiClient` from here.
 */

import axios, {
  type AxiosInstance,
  type InternalAxiosRequestConfig,
  type AxiosResponse,
  type AxiosError,
} from 'axios';
import { env }        from '@/config/env';
import { API_ENDPOINTS, ROUTES } from '@/config/constants';
import type { AuthResponse }    from '@/types/auth.types';
import type { ApiError }        from '@/types/api.types';

// ── Token helpers (keep storage logic in one place) ──────────────────────────

export const tokenStorage = {
  getAccess():  string | null { return localStorage.getItem(env.TOKEN_STORAGE_KEY); },
  getRefresh(): string | null { return localStorage.getItem(`${env.TOKEN_STORAGE_KEY}_refresh`); },
  getEmail():   string | null { return localStorage.getItem(`${env.TOKEN_STORAGE_KEY}_email`); },

  setTokens(access: string, refresh: string): void {
    localStorage.setItem(env.TOKEN_STORAGE_KEY, access);
    localStorage.setItem(`${env.TOKEN_STORAGE_KEY}_refresh`, refresh);
  },

  setEmail(email: string): void {
    localStorage.setItem(`${env.TOKEN_STORAGE_KEY}_email`, email);
  },

  clear(): void {
    localStorage.removeItem(env.TOKEN_STORAGE_KEY);
    localStorage.removeItem(`${env.TOKEN_STORAGE_KEY}_refresh`);
    localStorage.removeItem(`${env.TOKEN_STORAGE_KEY}_email`);
  },
};

// ── Axios instance ────────────────────────────────────────────────────────────

const apiClient: AxiosInstance = axios.create({
  baseURL: env.API_BASE_URL,
  timeout: 15_000,
  headers: {
    'Content-Type': 'application/json',
    'Accept':       'application/json',
  },
});

// ── REQUEST interceptor: inject JWT ──────────────────────────────────────────

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
    const token = tokenStorage.getAccess();
    if (token && config.headers) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    const email = tokenStorage.getEmail();
    if (email && config.headers) {
      config.headers['X-User-Email'] = email;
    }
    return config;
  },
  (error: unknown) => Promise.reject(error),
);

// ── RESPONSE interceptor: silent token refresh on 401 ────────────────────────

/** Track whether a refresh is already in-flight to avoid request storms */
let isRefreshing = false;
let refreshSubscribers: Array<(token: string) => void> = [];

function subscribeTokenRefresh(cb: (token: string) => void): void {
  refreshSubscribers.push(cb);
}

function onTokenRefreshed(newToken: string): void {
  refreshSubscribers.forEach((cb) => cb(newToken));
  refreshSubscribers = [];
}

apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,

  async (error: AxiosError<ApiError>) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    // Only attempt refresh for 401s that haven't been retried yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      const refreshToken = tokenStorage.getRefresh();

      if (!refreshToken) {
        // No refresh token — force logout
        tokenStorage.clear();
        window.location.href = ROUTES.LOGIN;
        return Promise.reject(error);
      }

      if (isRefreshing) {
        // Queue the request until refresh completes
        return new Promise<AxiosResponse>((resolve) => {
          subscribeTokenRefresh((newToken) => {
            if (originalRequest.headers) {
              originalRequest.headers['Authorization'] = `Bearer ${newToken}`;
            }
            resolve(apiClient(originalRequest));
          });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const { data } = await apiClient.post<AuthResponse>(
          API_ENDPOINTS.AUTH.REFRESH,
          { refreshToken },
        );

        tokenStorage.setTokens(data.accessToken, data.refreshToken);
        onTokenRefreshed(data.accessToken);

        if (originalRequest.headers) {
          originalRequest.headers['Authorization'] = `Bearer ${data.accessToken}`;
        }
        return apiClient(originalRequest);

      } catch {
        tokenStorage.clear();
        window.location.href = ROUTES.LOGIN;
        return Promise.reject(error);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  },
);

export default apiClient;

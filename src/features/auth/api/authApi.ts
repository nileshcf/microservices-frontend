/**
 * Auth API — RTK Query service
 *
 * Defines all API calls scoped to the auth feature.
 * Uses the shared Axios instance (with interceptors) under the hood via a
 * custom baseQuery, keeping the Bearer token injection DRY.
 *
 * Java analogy: this is the equivalent of an `@Service` class that wraps
 * `RestTemplate` / `WebClient` calls for the auth domain.
 */

import { createApi } from '@reduxjs/toolkit/query/react';
import type { BaseQueryFn } from '@reduxjs/toolkit/query';
import type { AxiosRequestConfig, AxiosError } from 'axios';

import apiClient                from '@/lib/axios/axiosInstance';
import { API_ENDPOINTS }       from '@/config/constants';
import type { AuthResponse }   from '@/types/auth.types';
import type { SerializedApiError } from '@/types/api.types';
import type {
  LoginRequest,
  RefreshTokenRequest,
} from '@/types/auth.types';

// ── Custom Axios base query ────────────────────────────────────────────────────

/**
 * RTK Query's default `fetchBaseQuery` uses the Fetch API.
 * We swap it with our intercepted Axios instance so that the Bearer token
 * injection and 401-refresh logic defined in axiosInstance.ts apply
 * automatically to every RTK Query call.
 */
const axiosBaseQuery: BaseQueryFn<
  AxiosRequestConfig,        // arg type
  unknown,                   // result type
  SerializedApiError         // error type
> = async (config) => {
  try {
    const result = await apiClient(config);
    return { data: result.data };
  } catch (axiosError) {
    const err = axiosError as AxiosError<{ message: string; status: number }>;
    return {
      error: {
        status:  err.response?.status  ?? 500,
        message: err.response?.data?.message ?? err.message ?? 'Unknown error',
      },
    };
  }
};

// ── Auth API definition ───────────────────────────────────────────────────────

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery:   axiosBaseQuery,
  endpoints:   (builder) => ({

    /**
     * POST /api/auth/login
     * Equivalent to Spring's `authenticationManager.authenticate()`
     */
    login: builder.mutation<AuthResponse, LoginRequest>({
      query: (credentials) => ({
        url:    API_ENDPOINTS.AUTH.LOGIN,
        method: 'POST',
        data:   credentials,
      }),
    }),

    /**
     * POST /api/auth/refresh
     * Accepts a refresh token, returns new access + refresh tokens.
     */
    refreshToken: builder.mutation<AuthResponse, RefreshTokenRequest>({
      query: (body) => ({
        url:    API_ENDPOINTS.AUTH.REFRESH,
        method: 'POST',
        data:   body,
      }),
    }),

    /**
     * POST /api/auth/logout
     * Invalidates the refresh token on the server.
     */
    logout: builder.mutation<void, void>({
      query: () => ({
        url:    API_ENDPOINTS.AUTH.LOGOUT,
        method: 'POST',
      }),
    }),
  }),
});

// Export auto-generated hooks for use in components
export const {
  useLoginMutation,
  useRefreshTokenMutation,
  useLogoutMutation,
} = authApi;

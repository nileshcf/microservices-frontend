/**
 * Auth API — RTK Query service
 *
 * Endpoints:
 *   login        POST /api/auth/login
 *   signup       POST /api/auth/signup
 *   refreshToken POST /api/auth/refresh
 *   logout       POST /api/auth/logout
 */

import { createApi } from '@reduxjs/toolkit/query/react';
import type { BaseQueryFn } from '@reduxjs/toolkit/query';
import type { AxiosRequestConfig, AxiosError } from 'axios';

import apiClient                from '@/lib/axios/axiosInstance';
import { API_ENDPOINTS }       from '@/config/constants';
import type {
  AuthResponse,
  LoginRequest,
  SignupRequest,
  SignupResponse,
  RefreshTokenRequest,
} from '@/types/auth.types';
import type { SerializedApiError } from '@/types/api.types';

// ── Custom Axios base query ────────────────────────────────────────────────────

const axiosBaseQuery: BaseQueryFn<
  AxiosRequestConfig,
  unknown,
  SerializedApiError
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

    /** POST /api/auth/login */
    login: builder.mutation<AuthResponse, LoginRequest>({
      query: (credentials) => ({
        url:    API_ENDPOINTS.AUTH.LOGIN,
        method: 'POST',
        data:   credentials,
      }),
    }),

    /**
     * POST /api/auth/signup
     * Matches Spring Boot SignupRequest record:
     *   email, password, username, phoneNumber
     */
    signup: builder.mutation<SignupResponse, SignupRequest>({
      query: (body) => ({
        url:    API_ENDPOINTS.AUTH.SIGNUP,
        method: 'POST',
        data:   body,
      }),
    }),

    /** POST /api/auth/refresh */
    refreshToken: builder.mutation<AuthResponse, RefreshTokenRequest>({
      query: (body) => ({
        url:    API_ENDPOINTS.AUTH.REFRESH,
        method: 'POST',
        data:   body,
      }),
    }),

    /** POST /api/auth/logout */
    logout: builder.mutation<void, void>({
      query: () => ({
        url:    API_ENDPOINTS.AUTH.LOGOUT,
        method: 'POST',
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useSignupMutation,
  useRefreshTokenMutation,
  useLogoutMutation,
} = authApi;

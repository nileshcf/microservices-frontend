/**
 * Auth Slice — Redux Toolkit
 *
 * Manages authentication state:
 *   - loginThunk  → POST /api/auth/login
 *   - signupThunk → POST /api/auth/signup
 *   - logoutThunk → POST /api/auth/logout
 */

import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import type {
  AuthState,
  AuthResponse,
  LoginRequest,
  SignupRequest,
  SignupResponse,
} from '@/types/auth.types';
import { tokenStorage }  from '@/lib/axios/axiosInstance';
import { API_ENDPOINTS } from '@/config/constants';
import apiClient         from '@/lib/axios/axiosInstance';
import type { AxiosError } from 'axios';
import type { ApiError }   from '@/types/api.types';

// ── loginThunk ────────────────────────────────────────────────────────────────

export const loginThunk = createAsyncThunk<
  AuthResponse,
  LoginRequest,
  { rejectValue: string }
>(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.post<AuthResponse>(
        API_ENDPOINTS.AUTH.LOGIN,
        credentials,
      );
      tokenStorage.setTokens(data.accessToken, data.refreshToken);
      tokenStorage.setEmail(data.email);
      return data;
    } catch (error) {
      const axiosErr = error as AxiosError<ApiError>;
      return rejectWithValue(
        axiosErr.response?.data?.message ?? axiosErr.message ?? 'Authentication failed.'
      );
    }
  },
);

// ── signupThunk ───────────────────────────────────────────────────────────────

export const signupThunk = createAsyncThunk<
  SignupResponse,
  SignupRequest,
  { rejectValue: string }
>(
  'auth/signup',
  async (signupData, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.post<SignupResponse>(
        API_ENDPOINTS.AUTH.SIGNUP,
        signupData,
      );
      return data;
    } catch (error) {
      const axiosErr = error as AxiosError<ApiError>;
      return rejectWithValue(
        axiosErr.response?.data?.message ?? axiosErr.message ?? 'Registration failed.'
      );
    }
  },
);

// ── logoutThunk ───────────────────────────────────────────────────────────────

export const logoutThunk = createAsyncThunk<void, void>(
  'auth/logout',
  async () => {
    try {
      await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
    } catch {
      // Clear local state regardless of server response
    } finally {
      tokenStorage.clear();
    }
  },
);

// ── Initial state ─────────────────────────────────────────────────────────────

const initialState: AuthState = {
  user:            null,
  accessToken:     tokenStorage.getAccess(),
  refreshToken:    tokenStorage.getRefresh(),
  isAuthenticated: !!tokenStorage.getAccess(),
  isLoading:       false,
  error:           null,
};

// ── Slice ─────────────────────────────────────────────────────────────────────

const authSlice = createSlice({
  name: 'auth',
  initialState,

  reducers: {
    clearError(state) {
      state.error     = null;
      state.isLoading = false;
    },
    setTokens(state, action: PayloadAction<{ accessToken: string; refreshToken: string }>) {
      state.accessToken     = action.payload.accessToken;
      state.refreshToken    = action.payload.refreshToken;
      state.isAuthenticated = true;
      tokenStorage.setTokens(action.payload.accessToken, action.payload.refreshToken);
    },
  },

  extraReducers: (builder) => {
    // ── loginThunk ────────────────────────────────────────────────────────────
    builder
      .addCase(loginThunk.pending, (state) => {
        state.isLoading = true;
        state.error     = null;
      })
      .addCase(loginThunk.fulfilled, (state, action: PayloadAction<AuthResponse>) => {
        state.isLoading       = false;
        state.isAuthenticated = true;
        state.user            = {
          userId: action.payload.userId,
          email:  action.payload.email,
          roles:  [...action.payload.roles],
        };
        state.accessToken     = action.payload.accessToken;
        state.refreshToken    = action.payload.refreshToken;
        state.error           = null;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.isLoading       = false;
        state.isAuthenticated = false;
        state.user            = null;
        state.accessToken     = null;
        state.refreshToken    = null;
        state.error           = action.payload ?? 'Login failed.';
      });

    // ── signupThunk ───────────────────────────────────────────────────────────
    builder
      .addCase(signupThunk.pending, (state) => {
        state.isLoading = true;
        state.error     = null;
      })
      .addCase(signupThunk.fulfilled, (state) => {
        state.isLoading = false;
        state.error     = null;
        // Do NOT auto-login after signup — redirect to /login instead
        // so the user explicitly signs in (common enterprise pattern).
      })
      .addCase(signupThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error     = action.payload ?? 'Registration failed.';
      });

    // ── logoutThunk ───────────────────────────────────────────────────────────
    builder
      .addCase(logoutThunk.fulfilled, (state) => {
        state.user            = null;
        state.accessToken     = null;
        state.refreshToken    = null;
        state.isAuthenticated = false;
        state.isLoading       = false;
        state.error           = null;
      });
  },
});

export const { clearError, setTokens } = authSlice.actions;
export default authSlice.reducer;

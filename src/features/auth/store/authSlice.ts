/**
 * Auth Slice — Redux Toolkit
 *
 * Manages the authentication state of the application:
 *   - user:            the authenticated User entity
 *   - accessToken:     the JWT access token
 *   - refreshToken:    the JWT refresh token
 *   - isAuthenticated: derived boolean — true when user + token are present
 *   - isLoading:       true while a login / logout request is in-flight
 *   - error:           last error message from the server
 *
 * Java analogy: this is the equivalent of a Spring `@Component` that holds
 * the SecurityContextHolder state for the current browser "session".
 */

import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import type { AuthState, AuthResponse, LoginRequest } from '@/types/auth.types';
import { tokenStorage }  from '@/lib/axios/axiosInstance';
import { API_ENDPOINTS } from '@/config/constants';
import apiClient         from '@/lib/axios/axiosInstance';
import type { AxiosError } from 'axios';
import type { ApiError }   from '@/types/api.types';

// ── Async Thunks ──────────────────────────────────────────────────────────────

/**
 * loginThunk — dispatched from LoginForm on form submission.
 *
 * On success: stores tokens in localStorage + updates Redux state.
 * On failure: returns a serialised error string via rejectWithValue.
 */
export const loginThunk = createAsyncThunk<
  AuthResponse,        // fulfilled payload type
  LoginRequest,        // argument type
  { rejectValue: string }
>(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.post<AuthResponse>(
        API_ENDPOINTS.AUTH.LOGIN,
        credentials,
      );
      // Persist tokens so the Axios interceptor can pick them up on next request
      tokenStorage.setTokens(data.accessToken, data.refreshToken);
      return data;
    } catch (error) {
      const axiosErr = error as AxiosError<ApiError>;
      const message =
        axiosErr.response?.data?.message ??
        axiosErr.message ??
        'Authentication failed. Please try again.';
      return rejectWithValue(message);
    }
  },
);

/**
 * logoutThunk — clears local state and optionally tells the server.
 */
export const logoutThunk = createAsyncThunk<void, void>(
  'auth/logout',
  async () => {
    try {
      // Fire-and-forget: tell the server to invalidate the refresh token
      await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
    } catch {
      // We clear local state regardless of server response
    } finally {
      tokenStorage.clear();
    }
  },
);

// ── Initial state ─────────────────────────────────────────────────────────────

const initialState: AuthState = {
  user:            null,
  accessToken:     tokenStorage.getAccess(),    // rehydrate from localStorage
  refreshToken:    tokenStorage.getRefresh(),
  isAuthenticated: !!tokenStorage.getAccess(),  // true if a token was stored
  isLoading:       false,
  error:           null,
};

// ── Slice ─────────────────────────────────────────────────────────────────────

const authSlice = createSlice({
  name: 'auth',
  initialState,

  reducers: {
    /** Clear any server-returned error (call on input change in the form) */
    clearError(state) {
      state.error = null;
    },

    /**
     * Manually set tokens — useful after a silent refresh done outside Redux
     * (e.g., via the Axios interceptor) to keep the store in sync.
     */
    setTokens(state, action: PayloadAction<{ accessToken: string; refreshToken: string }>) {
      state.accessToken    = action.payload.accessToken;
      state.refreshToken   = action.payload.refreshToken;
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
        state.user            = action.payload.user;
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

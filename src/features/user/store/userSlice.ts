/**
 * User Slice — Profile State Management
 *
 * Manages the current user's full profile:
 *   - fetchProfileThunk → GET /users/me
 *   - updateProfileThunk → PUT /users/me
 */

import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import type { User, UpdateUserRequest } from '@/types/auth.types';
import type { AxiosError }              from 'axios';
import type { ApiError }                from '@/types/api.types';
import { fetchCurrentUser, updateCurrentUser } from '@/features/user/api/userApi';

// ── State ─────────────────────────────────────────────────────────────────────

export interface UserState {
  profile:     User | null;
  isLoading:   boolean;
  isUpdating:  boolean;
  error:       string | null;
  updateError: string | null;
}

const initialState: UserState = {
  profile:     null,
  isLoading:   false,
  isUpdating:  false,
  error:       null,
  updateError: null,
};

// ── fetchProfileThunk ─────────────────────────────────────────────────────────

export const fetchProfileThunk = createAsyncThunk<
  User,
  void,
  { rejectValue: string }
>(
  'user/fetchProfile',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchCurrentUser();
    } catch (error) {
      const axiosErr = error as AxiosError<ApiError>;
      return rejectWithValue(
        axiosErr.response?.data?.message ?? axiosErr.message ?? 'Failed to fetch profile.',
      );
    }
  },
);

// ── updateProfileThunk ────────────────────────────────────────────────────────

export const updateProfileThunk = createAsyncThunk<
  User,
  UpdateUserRequest,
  { rejectValue: string }
>(
  'user/updateProfile',
  async (payload, { rejectWithValue }) => {
    try {
      return await updateCurrentUser(payload);
    } catch (error) {
      const axiosErr = error as AxiosError<ApiError>;
      return rejectWithValue(
        axiosErr.response?.data?.message ?? axiosErr.message ?? 'Failed to update profile.',
      );
    }
  },
);

// ── Slice ─────────────────────────────────────────────────────────────────────

const userSlice = createSlice({
  name: 'user',
  initialState,

  reducers: {
    clearUserError(state) {
      state.error       = null;
      state.updateError = null;
    },
    clearProfile(state) {
      state.profile     = null;
      state.isLoading   = false;
      state.isUpdating  = false;
      state.error       = null;
      state.updateError = null;
    },
  },

  extraReducers: (builder) => {
    // ── fetchProfileThunk ───────────────────────────────────────────────────
    builder
      .addCase(fetchProfileThunk.pending, (state) => {
        state.isLoading = true;
        state.error     = null;
      })
      .addCase(fetchProfileThunk.fulfilled, (state, action: PayloadAction<User>) => {
        state.isLoading = false;
        state.profile   = { ...action.payload, roles: [...action.payload.roles] };
        state.error     = null;
      })
      .addCase(fetchProfileThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error     = action.payload ?? 'Failed to fetch profile.';
      });

    // ── updateProfileThunk ──────────────────────────────────────────────────
    builder
      .addCase(updateProfileThunk.pending, (state) => {
        state.isUpdating  = true;
        state.updateError = null;
      })
      .addCase(updateProfileThunk.fulfilled, (state, action: PayloadAction<User>) => {
        state.isUpdating  = false;
        state.profile     = { ...action.payload, roles: [...action.payload.roles] };
        state.updateError = null;
      })
      .addCase(updateProfileThunk.rejected, (state, action) => {
        state.isUpdating  = false;
        state.updateError = action.payload ?? 'Failed to update profile.';
      });
  },
});

export const { clearUserError, clearProfile } = userSlice.actions;
export default userSlice.reducer;

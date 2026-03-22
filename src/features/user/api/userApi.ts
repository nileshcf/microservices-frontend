/**
 * User API — Profile Service
 *
 * Axios-based service for the /users/me endpoints.
 * Uses the shared `apiClient` so Bearer tokens are auto-injected.
 */

import apiClient          from '@/lib/axios/axiosInstance';
import { API_ENDPOINTS }  from '@/config/constants';
import type { User, UpdateUserRequest } from '@/types/auth.types';

/** GET /users/me — fetch the authenticated user's full profile */
export async function fetchCurrentUser(): Promise<User> {
  const { data } = await apiClient.get<User>(API_ENDPOINTS.USER.ME);
  return data;
}

/** PUT /users/me — update the authenticated user's profile fields */
export async function updateCurrentUser(payload: UpdateUserRequest): Promise<User> {
  const { data } = await apiClient.put<User>(API_ENDPOINTS.USER.ME, payload);
  return data;
}

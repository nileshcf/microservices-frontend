/**
 * Auth Selectors
 *
 * Memoised selectors built with `createSelector` from RTK.
 * Components should import from here rather than accessing state.auth directly.
 *
 * Java analogy: think of these as repository query methods — a clean API
 * layer over raw data storage, allowing implementation details to change
 * without breaking consumers.
 */

import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/lib/redux/store';

// ── Base selector ─────────────────────────────────────────────────────────────
const selectAuthState = (state: RootState) => state.auth;

// ── Derived selectors (memoised) ──────────────────────────────────────────────

export const selectCurrentUser = createSelector(
  selectAuthState,
  (auth) => auth.user,
);

export const selectIsAuthenticated = createSelector(
  selectAuthState,
  (auth) => auth.isAuthenticated,
);

export const selectAuthIsLoading = createSelector(
  selectAuthState,
  (auth) => auth.isLoading,
);

export const selectAuthError = createSelector(
  selectAuthState,
  (auth) => auth.error,
);

export const selectAccessToken = createSelector(
  selectAuthState,
  (auth) => auth.accessToken,
);

/** Derived: full display name for the authenticated user */
export const selectUserDisplayName = createSelector(
  selectCurrentUser,
  (user) => (user ? `${user.firstName} ${user.lastName}` : null),
);

/** Derived: true if the current user has the given role (Spring-style) */
export const selectHasRole = (role: string) =>
  createSelector(
    selectCurrentUser,
    (user) => user?.roles.includes(role) ?? false,
  );

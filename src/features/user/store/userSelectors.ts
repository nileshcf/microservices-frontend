/**
 * User Selectors — Memoised profile selectors
 */

import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/lib/redux/store';

const selectUserState = (state: RootState) => state.user;

export const selectUserProfile = createSelector(
  selectUserState,
  (user) => user.profile,
);

export const selectProfileLoading = createSelector(
  selectUserState,
  (user) => user.isLoading,
);

export const selectProfileUpdating = createSelector(
  selectUserState,
  (user) => user.isUpdating,
);

export const selectProfileError = createSelector(
  selectUserState,
  (user) => user.error,
);

export const selectProfileUpdateError = createSelector(
  selectUserState,
  (user) => user.updateError,
);

/** Derived: display name — prefer name, then username, then email prefix */
export const selectUserDisplayName = createSelector(
  selectUserProfile,
  (profile) => {
    if (!profile) return null;
    return profile.name || profile.username || profile.email.split('@')[0];
  },
);

/** Derived: user avatar initial — first letter of name or email */
export const selectUserInitial = createSelector(
  selectUserProfile,
  (profile) => {
    if (!profile) return '?';
    const source = profile.name || profile.username || profile.email;
    return source.charAt(0).toUpperCase();
  },
);

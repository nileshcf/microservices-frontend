/**
 * Auth feature — public API barrel
 *
 * Only export what other features/modules are allowed to consume.
 * Internal implementation files (store internals, sub-components) are NOT
 * re-exported here — they are considered private to the auth module.
 *
 * Java analogy: this is the module's public interface, like a package's
 * exported classes vs. package-private helpers.
 */

// Types
export type { LoginRequest, AuthResponse, User, AuthState } from '@/types/auth.types';

// Store — actions & selectors
export { loginThunk, logoutThunk, clearError, setTokens } from './store/authSlice';
export {
  selectCurrentUser,
  selectIsAuthenticated,
  selectAuthIsLoading,
  selectAuthError,
  selectAccessToken,
  selectUserDisplayName,
  selectHasRole,
} from './store/authSelectors';

// RTK Query hooks
export { useLoginMutation, useLogoutMutation } from './api/authApi';

// Routes (consumed by AppRouter)
export { default as AuthRoutes } from './routes/AuthRoutes';

/**
 * Auth feature — public barrel export
 */

// Types
export type {
  LoginRequest,
  SignupRequest,
  SignupResponse,
  AuthResponse,
  User,
  AuthState,
} from '@/types/auth.types';

// Store — actions & selectors
export { loginThunk, signupThunk, logoutThunk, clearError, setTokens } from './store/authSlice';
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
export {
  useLoginMutation,
  useSignupMutation,
  useLogoutMutation,
} from './api/authApi';

// Routes (consumed by AppRouter)
export { default as AuthRoutes } from './routes/AuthRoutes';

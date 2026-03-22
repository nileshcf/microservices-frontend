/**
 * Redux Store Configuration
 *
 * Uses redux-persist to survive page refreshes.
 * Only the `auth` slice is persisted; add other slices to `whitelist` as needed.
 *
 * Java analogy: this is the equivalent of your Spring ApplicationContext —
 * it bootstraps all "beans" (reducers/middleware) and is provided globally.
 */

import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // defaults to localStorage

import authReducer from '@/features/auth/store/authSlice';
import userReducer from '@/features/user/store/userSlice';
import { authApi }  from '@/features/auth/api/authApi';

// ── Root reducer ─────────────────────────────────────────────────────────────

const rootReducer = combineReducers({
  // Feature slices
  auth: authReducer,
  user: userReducer,

  // RTK Query API reducers — one per feature's api definition
  [authApi.reducerPath]: authApi.reducer,
});

// ── Persist config ────────────────────────────────────────────────────────────

const persistConfig = {
  key:       'root',
  storage,
  /**
   * Only persist auth state. RTK Query cache is intentionally excluded —
   * it is re-fetched on demand and should not survive refreshes stale.
   */
  whitelist: ['auth'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

// ── Store ─────────────────────────────────────────────────────────────────────

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // redux-persist dispatches non-serialisable actions internally
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(authApi.middleware),
  devTools: !import.meta.env.PROD,
});

export const persistor = persistStore(store);

// ── Types (re-exported for use throughout the app) ────────────────────────────

/** Inferred type of the full Redux state tree */
export type RootState = ReturnType<typeof rootReducer>;

/** Inferred type of the store's dispatch function */
export type AppDispatch = typeof store.dispatch;

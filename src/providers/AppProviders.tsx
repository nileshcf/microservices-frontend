/**
 * AppProviders
 *
 * Composes all global React context providers in the correct order:
 *   1. PersistGate — holds render until redux-persist rehydration completes
 *   2. Redux Provider — makes the store available to all components
 *   3. BrowserRouter — enables React Router v6 navigation
 *
 * Java analogy: equivalent to Spring Boot's auto-configuration that wires up
 * all global infrastructure beans before the application starts handling
 * requests.
 *
 * Adding a new provider (e.g., a Toast or Theme provider)?
 * Simply wrap it around {children} here — zero changes elsewhere.
 */

import React from 'react';
import { Provider }        from 'react-redux';
import { PersistGate }     from 'redux-persist/integration/react';
import { BrowserRouter }   from 'react-router-dom';
import { store, persistor } from '@/lib/redux/store';
import Spinner              from '@/components/ui/Spinner';

interface AppProvidersProps {
  children: React.ReactNode;
}

const AppProviders: React.FC<AppProvidersProps> = ({ children }) => (
  <Provider store={store}>
    <PersistGate
      loading={
        // Show a minimal splash while redux-persist rehydrates from localStorage
        <div className="flex min-h-screen items-center justify-center bg-[#0b0f1a]">
          <Spinner className="h-8 w-8 text-brand-400" label="Restoring session…" />
        </div>
      }
      persistor={persistor}
    >
      <BrowserRouter>
        {children}
      </BrowserRouter>
    </PersistGate>
  </Provider>
);

export default AppProviders;

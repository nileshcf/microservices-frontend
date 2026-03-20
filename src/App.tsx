/**
 * App — Root Component
 *
 * Kept intentionally thin. Its only job is to mount the router inside the
 * provider tree. All routing logic lives in AppRouter; all provider logic
 * lives in AppProviders.
 *
 * This mirrors the separation in Spring Boot between Application.java
 * (entry point) and the auto-configured beans.
 */

import React from 'react';
import AppRouter from '@/routes/AppRouter';

const App: React.FC = () => <AppRouter />;

export default App;

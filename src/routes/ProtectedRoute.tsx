/**
 * ProtectedRoute — Route Guard
 *
 * Wraps any <Route> element that requires authentication.
 * Redirects to /login if the user is not authenticated, preserving the
 * intended destination in location state so the post-login redirect works.
 *
 * Usage in AppRouter:
 *   <Route element={<ProtectedRoute />}>
 *     <Route path="/dashboard" element={<DashboardPage />} />
 *   </Route>
 *
 * Java analogy: equivalent to a Spring Security `http.authorizeHttpRequests()`
 * rule that requires authentication for a path pattern.
 */

import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsAuthenticated } from '@/features/auth/store/authSelectors';
import { ROUTES } from '@/config/constants';

interface ProtectedRouteProps {
  /** Optional: require a specific role (Spring-style, e.g. "ROLE_ADMIN") */
  requiredRole?: string;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ requiredRole: _requiredRole }) => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const location        = useLocation();

  if (!isAuthenticated) {
    return (
      <Navigate
        to={ROUTES.LOGIN}
        replace
        state={{ from: location }} // post-login can redirect back here
      />
    );
  }

  // Future: role check
  // if (requiredRole && !user?.roles.includes(requiredRole)) {
  //   return <Navigate to={ROUTES.FORBIDDEN} replace />;
  // }

  return <Outlet />;
};

export default ProtectedRoute;

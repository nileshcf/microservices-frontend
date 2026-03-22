/**
 * DashboardLayout — Clean white shell for dashboard pages
 *
 * Auto-fetches the user profile on mount if not already loaded.
 */

import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch }    from '@/lib/redux/store';
import { selectIsAuthenticated } from '@/features/auth/store/authSelectors';
import { selectUserProfile }     from '@/features/user/store/userSelectors';
import { fetchProfileThunk }     from '@/features/user/store/userSlice';
import Sidebar from '@/features/dashboard/components/Sidebar';
import Topbar  from '@/features/dashboard/components/Topbar';

const DashboardLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const dispatch        = useDispatch<AppDispatch>();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const profile         = useSelector(selectUserProfile);

  // Auto-fetch profile when dashboard loads
  useEffect(() => {
    if (isAuthenticated && !profile) {
      dispatch(fetchProfileThunk());
    }
  }, [dispatch, isAuthenticated, profile]);

  return (
    <div className="flex h-screen overflow-hidden bg-surface-subtle">

      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/30 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />

        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

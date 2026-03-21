/**
 * DashboardLayout
 *
 * Persistent shell that wraps every dashboard page.
 * Contains:
 *   - Sidebar (collapsible on mobile)
 *   - Topbar (user menu, notifications)
 *   - <Outlet /> where child pages render
 */

import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '@/features/dashboard/components/Sidebar';
import Topbar  from '@/features/dashboard/components/Topbar';

const DashboardLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-[#0b0f1a]">

      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/60 backdrop-blur-sm lg:hidden"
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

import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import { DataProvider } from '../context/DataContext';

export default function DashboardLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false); // mobile drawer
  const [collapsed, setCollapsed] = useState(true); // tablet icon-only mode
  const { pathname } = useLocation();

  useEffect(() => setDrawerOpen(false), [pathname]);

  return (
    // DataProvider is mounted only for signed-in users, so tasks/categories load once after login.
    <DataProvider>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <Navbar onMenuClick={() => setDrawerOpen(true)} />
        <Sidebar open={drawerOpen} collapsed={collapsed} onClose={() => setDrawerOpen(false)} onToggleCollapse={() => setCollapsed((c) => !c)} />
        <main className={`pt-16 transition-[margin] duration-200 ${collapsed ? 'md:ml-20 lg:ml-64' : 'md:ml-64'}`}>
          <div className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </DataProvider>
  );
}

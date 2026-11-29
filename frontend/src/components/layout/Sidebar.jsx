import { NavLink } from 'react-router-dom';
import { CheckSquare, ChevronsLeft, ChevronsRight, LayoutDashboard, LogOut, Tags, User } from 'lucide-react';
import useAuth from '../../hooks/useAuth';

const LINKS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/tasks', label: 'My Tasks', icon: CheckSquare },
  { to: '/categories', label: 'Categories', icon: Tags },
  { to: '/profile', label: 'Profile', icon: User },
];

// Mobile: slide-in drawer. Tablet (md): collapsible to icons. Desktop (lg+): always expanded.
export default function Sidebar({ open, collapsed, onClose, onToggleCollapse }) {
  const { logout } = useAuth();
  const hideLabel = collapsed ? 'md:hidden lg:inline' : '';
  const center = collapsed ? 'md:justify-center lg:justify-start' : '';
  const itemBase = `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${center}`;

  return (
    <>
      {open && <div className="fixed inset-0 top-16 z-30 bg-slate-900/50 md:hidden" onClick={onClose} aria-hidden="true" />}
      <aside
        className={`fixed bottom-0 left-0 top-16 z-40 flex w-64 flex-col border-r border-slate-200 bg-white px-3 py-4 transition-[transform,width] duration-200 dark:border-slate-800 dark:bg-slate-900 md:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        } ${collapsed ? 'md:w-20 lg:w-64' : 'md:w-64'}`}
        aria-label="Main navigation"
      >
        <nav className="flex-1 space-y-1">
          {LINKS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              title={label}
              className={({ isActive }) =>
                `${itemBase} ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 dark:bg-primary-500/15 dark:text-primary-300'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`
              }
            >
              <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className={hideLabel}>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="space-y-1 border-t border-slate-200 pt-3 dark:border-slate-800">
          <button
            onClick={logout}
            title="Logout"
            className={`${itemBase} w-full text-slate-600 hover:bg-danger-50 hover:text-danger-600 dark:text-slate-300 dark:hover:bg-danger-500/10 dark:hover:text-danger-300`}
          >
            <LogOut className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className={hideLabel}>Logout</span>
          </button>
          <button
            onClick={onToggleCollapse}
            className={`${itemBase} hidden w-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 md:flex lg:hidden`}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronsRight className="h-5 w-5 shrink-0" /> : <ChevronsLeft className="h-5 w-5 shrink-0" />}
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>
    </>
  );
}

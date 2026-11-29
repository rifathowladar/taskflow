import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Moon, Search, Sun } from 'lucide-react';
import Logo from './Logo';
import NotificationMenu from './NotificationMenu';
import ProfileMenu from './ProfileMenu';
import useTheme from '../../hooks/useTheme';

export default function Navbar({ onMenuClick }) {
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const [query, setQuery] = useState('');

  // Keep the box in sync with the search shown on the tasks page.
  useEffect(() => {
    setQuery(pathname === '/tasks' ? new URLSearchParams(search).get('search') || '' : '');
  }, [pathname, search]);

  const submit = (e) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/tasks?search=${encodeURIComponent(q)}` : '/tasks');
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/90 px-4 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90 sm:px-6">
      <button onClick={onMenuClick} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 md:hidden" aria-label="Open navigation menu">
        <Menu className="h-5 w-5" />
      </button>
      <Link to="/dashboard" className="shrink-0" aria-label="TaskFlow home">
        <Logo />
      </Link>

      <form onSubmit={submit} role="search" className="relative ml-auto min-w-0 max-w-md flex-1 md:ml-6">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search tasks"
          aria-label="Search tasks"
          className="field-input pl-9"
        />
      </form>

      <div className="flex items-center gap-1 md:ml-auto">
        <button onClick={toggleTheme} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800" aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>
          {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
        <NotificationMenu />
        <ProfileMenu />
      </div>
    </header>
  );
}

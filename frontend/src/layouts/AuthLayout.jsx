import { Outlet } from 'react-router-dom';
import { CalendarClock, CheckCircle2, Circle, Moon, Sun } from 'lucide-react';
import Logo from '../components/layout/Logo';
import useTheme from '../hooks/useTheme';

const SAMPLE = [
  { title: 'Send the Q3 report', done: true },
  { title: 'Review pull requests', done: true },
  { title: 'Plan next sprint', done: false },
];

export default function AuthLayout() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="hidden flex-col justify-between bg-primary-600 p-12 text-white lg:flex">
        <Logo light />
        <div>
          <h2 className="max-w-md text-4xl font-bold leading-tight tracking-tight">Plan the week. Finish the work.</h2>
          <p className="mt-3 max-w-md text-primary-100">Keep tasks, categories and due dates in one place so nothing slips.</p>
          <ul className="mt-10 max-w-sm space-y-3">
            {SAMPLE.map(({ title, done }) => (
              <li key={title} className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3">
                {done ? <CheckCircle2 className="h-5 w-5 text-success-300" aria-hidden="true" /> : <Circle className="h-5 w-5 text-primary-200" aria-hidden="true" />}
                <span className={done ? 'text-primary-100 line-through' : ''}>{title}</span>
              </li>
            ))}
            <li className="flex items-center gap-2 px-4 text-sm text-primary-100">
              <CalendarClock className="h-4 w-4" aria-hidden="true" /> 2 of 3 done today
            </li>
          </ul>
        </div>
        <p className="text-sm text-primary-200">© {new Date().getFullYear()} TaskFlow</p>
      </aside>

      <main className="relative flex items-center justify-center bg-slate-50 px-4 py-10 dark:bg-slate-900">
        <button onClick={toggleTheme} className="absolute right-4 top-4 rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800" aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>
          {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden"><Logo /></div>
          <Outlet />
        </div>
      </main>
    </div>
  );
}

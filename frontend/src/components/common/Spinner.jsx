import { Loader2 } from 'lucide-react';

export default function Spinner({ fullScreen = false, label = 'Loading' }) {
  const spinner = <Loader2 className="h-6 w-6 animate-spin text-primary-500" aria-label={label} role="status" />;
  if (!fullScreen) return spinner;
  return <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-900">{spinner}</div>;
}

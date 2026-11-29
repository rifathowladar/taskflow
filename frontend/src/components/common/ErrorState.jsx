import { AlertCircle } from 'lucide-react';
import Button from './Button';

export default function ErrorState({ message, onRetry }) {
  return (
    <div role="alert" className="flex flex-col items-center rounded-2xl border border-danger-200 bg-danger-50 px-6 py-10 text-center dark:border-danger-500/30 dark:bg-danger-500/10">
      <AlertCircle className="mb-3 h-8 w-8 text-danger-500" aria-hidden="true" />
      <h3 className="font-semibold text-slate-900 dark:text-slate-100">Couldn’t load your data</h3>
      <p className="mt-1 max-w-md text-sm text-slate-600 dark:text-slate-300">{message}</p>
      {onRetry && (
        <Button variant="secondary" className="mt-4" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}

const TONES = {
  primary: 'bg-primary-50 text-primary-600 dark:bg-primary-500/15 dark:text-primary-300',
  success: 'bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-300',
  warning: 'bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-300',
  danger: 'bg-danger-50 text-danger-600 dark:bg-danger-500/15 dark:text-danger-300',
  secondary: 'bg-secondary-50 text-secondary-600 dark:bg-secondary-500/15 dark:text-secondary-300',
};

export default function StatCard({ label, value, hint, icon: Icon, tone = 'primary' }) {
  return (
    <div className="card p-4 transition-shadow hover:shadow-md">
      <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg ${TONES[tone]}`}>
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
      {hint && <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">{hint}</p>}
    </div>
  );
}

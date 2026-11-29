const TONES = {
  neutral: 'bg-slate-100 text-slate-700 dark:bg-slate-700/60 dark:text-slate-200',
  primary: 'bg-primary-50 text-primary-700 dark:bg-primary-500/15 dark:text-primary-300',
  success: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-300',
  warning: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-300',
  danger: 'bg-danger-50 text-danger-700 dark:bg-danger-500/15 dark:text-danger-300',
  info: 'bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300',
};

export default function Badge({ tone = 'neutral', children }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${TONES[tone]}`}>
      {children}
    </span>
  );
}

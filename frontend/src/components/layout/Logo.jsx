import { Check } from 'lucide-react';
import { APP_NAME } from '../../utils/constants';

export default function Logo({ light = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${light ? 'bg-white text-primary-600' : 'bg-primary-500 text-white'}`}>
        <Check className="h-5 w-5" strokeWidth={3} aria-hidden="true" />
      </span>
      <span className={`text-lg font-bold tracking-tight ${light ? 'text-white' : ''}`}>{APP_NAME}</span>
    </span>
  );
}

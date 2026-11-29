import { getInitials, resolveImageUrl } from '../../utils/helpers';

const SIZES = { sm: 'h-8 w-8 text-xs', md: 'h-10 w-10 text-sm', xl: 'h-24 w-24 text-2xl' };

export default function Avatar({ src, name, size = 'md', className = '' }) {
  const url = resolveImageUrl(src);
  return url ? (
    <img src={url} alt={name ? `${name}'s profile` : 'Profile'} className={`${SIZES[size]} rounded-full object-cover ${className}`} />
  ) : (
    <span
      className={`${SIZES[size]} inline-flex items-center justify-center rounded-full bg-primary-500 font-semibold text-white ${className}`}
      aria-hidden="true"
    >
      {getInitials(name)}
    </span>
  );
}

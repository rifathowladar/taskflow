import Badge from '../common/Badge';
import { PRIORITIES, PRIORITY_TONES, STATUSES, STATUS_TONES } from '../../utils/constants';

const label = (list, value) => list.find((i) => i.value === value)?.label || value || '—';

export const PriorityBadge = ({ priority }) => (
  <Badge tone={PRIORITY_TONES[priority] || 'neutral'}>{label(PRIORITIES, priority)} priority</Badge>
);

export const StatusBadge = ({ status }) => (
  <Badge tone={STATUS_TONES[status] || 'neutral'}>{label(STATUSES, status)}</Badge>
);

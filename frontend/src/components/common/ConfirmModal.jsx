import { AlertTriangle } from 'lucide-react';
import Modal from './Modal';
import Button from './Button';

// Reusable confirmation dialog (used for deleting tasks and categories).
export default function ConfirmModal({ open, title, message, confirmText = 'Delete', loading = false, onConfirm, onCancel }) {
  return (
    <Modal open={open} onClose={loading ? () => {} : onCancel} title={title} size="sm">
      <div className="flex gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-danger-50 text-danger-500 dark:bg-danger-500/15">
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="text-sm text-slate-600 dark:text-slate-300">{message}</div>
      </div>
      <div className="mt-6 flex justify-end gap-2">
        <Button variant="secondary" onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
        <Button variant="danger" onClick={onConfirm} loading={loading}>
          {confirmText}
        </Button>
      </div>
    </Modal>
  );
}

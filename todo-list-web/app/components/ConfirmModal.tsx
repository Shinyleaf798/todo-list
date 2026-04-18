'use client';

type ConfirmModalProps = {
  cancelText?: string;
  confirmText?: string;
  disabled?: boolean;
  message: string;
  title: string;
  onCancel: () => void;
  onConfirm: () => void;
};

export function ConfirmModal({
  cancelText = 'Cancel',
  confirmText = 'Delete',
  disabled = false,
  message,
  title,
  onCancel,
  onConfirm,
}: ConfirmModalProps) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4">
      <div className="w-full max-w-sm rounded-lg bg-white p-5 shadow-2xl shadow-slate-900/20">
        <h3 className="text-lg font-black text-slate-950">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">{message}</p>
        <div className="mt-5 flex justify-end gap-3">
          <button
            className="h-10 rounded-lg border border-slate-300 bg-white px-5 font-black text-slate-700 disabled:opacity-50"
            disabled={disabled}
            type="button"
            onClick={onCancel}
          >
            {cancelText}
          </button>
          <button
            className="h-10 rounded-lg bg-red-600 px-5 font-black text-white disabled:opacity-50"
            disabled={disabled}
            type="button"
            onClick={onConfirm}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

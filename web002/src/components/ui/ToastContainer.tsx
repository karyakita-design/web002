import React from 'react';
import { Check, Info, AlertTriangle, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
    >
      {toasts.map((toast) => {
        const icon =
          toast.tone === 'success' ? (
            <Check className="w-4 h-4 shrink-0 text-[var(--laguna-dark)]" aria-hidden="true" />
          ) : toast.tone === 'warning' ? (
            <AlertTriangle className="w-4 h-4 shrink-0 text-[var(--karang-dark)]" aria-hidden="true" />
          ) : (
            <Info className="w-4 h-4 shrink-0 text-[var(--laut-dalam)]" aria-hidden="true" />
          );

        return (
          <div
            key={toast.id}
            role="status"
            style={{ boxShadow: 'var(--shadow-float)' }}
            className="pointer-events-auto flex items-start gap-3 rounded-lg bg-white border border-[var(--laut-dalam-soft)] px-4 py-3 text-sm text-[var(--laut-dalam)]"
          >
            <span className="mt-0.5">{icon}</span>
            <p className="flex-1 leading-snug">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Tutup pemberitahuan"
              className="p-1 -m-1 text-[var(--laut-dalam-muted)] hover:text-[var(--laut-dalam)] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

import { Typography } from '@/app/components/Typography';
import type { FlashMessage } from '@/types';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';

type Toast = {
  id: number;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
};

type ToastItemProps = Toast & {
  onClose: (id: number) => void;
};

type ShowToast = (message: string, type: Toast['type']) => void;

const ToastContext = createContext<ShowToast | null>(null);

export function useToast() {
  const showToast = useContext(ToastContext);
  if (!showToast) throw new Error('useToast must be used within Toast');
  return showToast;
}

function ToastItem({ id, message, type, onClose }: ToastItemProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id);
    }, 2000);

    return () => clearTimeout(timer);
  }, [id, onClose]);

  const typeStyles: Record<Toast['type'], string> = {
    success: 'alert-success',
    error: 'alert-error',
    warning: 'alert-warning',
    info: 'alert-info',
  };

  const icons: Record<Toast['type'], string> = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ',
  };

  return (
    <div
      role={type === 'error' ? 'alert' : undefined}
      className={`alert ${typeStyles[type]} z-30 mb-2`}
    >
      <span>{icons[type]}</span>
      <Typography as="span" variant="body-sm" tone="inherit">
        {message}
      </Typography>
    </div>
  );
}

export default function Toast({
  flash,
  children,
}: {
  flash: FlashMessage;
  children?: ReactNode;
}) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(0);
  const showToast = useCallback<ShowToast>((message, type) => {
    const toast = { id: nextId.current++, message, type };
    setToasts((prev) => [...prev, toast]);
  }, []);

  useEffect(() => {
    if (flash.success) showToast(flash.success, 'success');
    if (flash.error) showToast(flash.error, 'error');
    if (flash.warning) showToast(flash.warning, 'warning');
    if (flash.message) showToast(flash.message, 'info');
  }, [flash, showToast]);

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      {toasts.length > 0 && (
        <ToastPortal>
          {toasts.map((toast) => (
            <ToastItem key={toast.id} {...toast} onClose={removeToast} />
          ))}
        </ToastPortal>
      )}
    </ToastContext.Provider>
  );
}

function ToastPortal({ children }: { children: ReactNode }) {
  if (typeof window === 'undefined') return null;
  return createPortal(
    <div className="toast-bottom toast-end toast fixed z-60">{children}</div>,
    document.body,
  );
}

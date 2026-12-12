import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/cn';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  ariaLabel: string;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
}

/** Accessible portal modal handling backdrop blur, Escape dismissal, and scroll locking. */
export function Modal({
  isOpen,
  onClose,
  ariaLabel,
  className,
  containerClassName,
  children,
}: ModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className={cn('fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-6', containerClassName)}
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
    >
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-black/60 backdrop-blur-sm animate-modal-backdrop"
        onClick={onClose}
      />
      <div
        className={cn(
          'relative z-10 w-full max-w-3xl bg-surface border border-border rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-modal-content',
          className
        )}
      >
        {children}
      </div>
    </div>,
    document.body
  );
}

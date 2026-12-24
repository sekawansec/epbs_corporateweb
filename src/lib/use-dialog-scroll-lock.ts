'use client';
import { useEffect } from 'react';
// Menu and lightbox share ownership of scroll locking, including nested dialogs.
let locks = 0;
let previousOverflow = '';
export function useDialogScrollLock(open: boolean) {
  useEffect(() => {
    if (!open) return;
    if (locks++ === 0) {
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    return () => {
      if (--locks === 0) document.body.style.overflow = previousOverflow;
    };
  }, [open]);
}

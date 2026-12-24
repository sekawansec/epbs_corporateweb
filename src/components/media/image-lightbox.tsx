'use client';

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ResponsiveImage } from './responsive-image';
import { preloadAdjacentImages } from '@/lib/preload';
import { useDialogScrollLock } from '@/lib/use-dialog-scroll-lock';
import type { ImageAsset } from '@/types/asset';
import type { Locale } from '@/types/locale';
import type { Dictionary } from '@/i18n/get-dictionary';

const sizes = '(min-width: 1072px) 944px, 90vw';

export interface LightboxSelection {
  index: number;
  trigger: HTMLButtonElement;
}

export function ImageLightbox({
  images,
  selection,
  locale,
  labels,
  onClose,
  captions,
  title = labels.gallery,
  animated = false,
  projectPreview = false,
}: {
  images: readonly ImageAsset[];
  selection: LightboxSelection;
  locale: Locale;
  labels: Dictionary['ui'];
  onClose: () => void;
  captions?: readonly ReactNode[];
  title?: string;
  animated?: boolean;
  projectPreview?: boolean;
}) {
  const [index, setIndex] = useState(selection.index);
  const targetIndex = useRef(selection.index);
  const requestId = useRef(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const titleId = useId();
  const instructions = useId();
  const active = images[index];
  const count = labels.imageCount
    .replace('{current}', String(index + 1))
    .replace('{total}', String(images.length));

  useLayoutEffect(() => {
    const element = dialog.current;
    if (element && !element.open) {
      element.showModal();
      closeButton.current?.focus({ preventScroll: true });
    }
  }, []);
  useEffect(() => {
    preloadAdjacentImages(images, index, sizes);
  }, [images, index]);
  useDialogScrollLock(true);
  useEffect(
    () => () => {
      requestId.current += 1;
    },
    [],
  );

  function changeImage(next: (current: number) => number) {
    const element = dialog.current;
    if (element?.hasAttribute('data-closing')) return;
    if (
      images.length > 1 &&
      animated &&
      element?.querySelector('figcaption')?.contains(document.activeElement)
    ) {
      closeButton.current?.focus({ preventScroll: true });
    }
    const target = next(targetIndex.current);
    targetIndex.current = target;
    const request = ++requestId.current;
    if (target === index) return;
    const preload = new Image();
    const finish = () => {
      if (
        request === requestId.current &&
        dialog.current?.open &&
        !dialog.current.hasAttribute('data-closing')
      )
        setIndex(target);
    };
    const ready = () => {
      void preload
        .decode()
        .catch(() => undefined)
        .then(finish);
    };
    preload.onload = ready;
    preload.onerror = finish;
    preload.src = images[target].src;
    if (preload.complete) ready();
  }

  function move(delta: number) {
    changeImage((current) => (current + delta + images.length) % images.length);
  }

  function requestClose() {
    const element = dialog.current;
    if (!element?.open || element.hasAttribute('data-closing')) return;
    if (
      !animated ||
      !element.getAnimations ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      element.close();
      return;
    }

    // Leave the dialog in the top layer and the page locked until the exit settles.
    element.dataset.closing = '';
    const exits = element
      .getAnimations()
      .filter((animation) => 'transitionProperty' in animation);
    if (!exits.length) {
      element.close();
      return;
    }
    void Promise.allSettled(exits.map((animation) => animation.finished)).then(
      () => {
        if (element.isConnected && element.open) element.close();
      },
    );
  }

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      data-preview-motion={animated ? '' : undefined}
      data-project-preview={projectPreview ? '' : undefined}
      aria-labelledby={titleId}
      aria-describedby={instructions}
      onCancel={(event) => {
        if (!animated) return;
        event.preventDefault();
        requestClose();
      }}
      onClose={() => {
        onClose();
        selection.trigger.focus({ preventScroll: true });
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < bounds.left ||
          event.clientX > bounds.right ||
          event.clientY < bounds.top ||
          event.clientY > bounds.bottom
        ) {
          requestClose();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === 'Home' || event.key === 'End') {
          event.preventDefault();
          changeImage(() => (event.key === 'Home' ? 0 : images.length - 1));
        }
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
    >
      <div className="lightbox-toolbar">
        <p id={titleId}>{title}</p>
        <button
          ref={closeButton}
          className="icon-button"
          type="button"
          aria-label={labels.closeGallery}
          onClick={requestClose}
        >
          <X aria-hidden="true" />
        </button>
      </div>
      <div className="lightbox-panel">
        <p id={instructions} className="sr-only">
          {labels.galleryInstructions}
        </p>
        <figure className="lightbox-figure">
          <div
            className="lightbox-media"
            onPointerDown={(event) => {
              touch.current =
                event.pointerType === 'touch' && event.isPrimary
                  ? { x: event.clientX, y: event.clientY }
                  : null;
            }}
            onPointerCancel={() => {
              touch.current = null;
            }}
            onPointerUp={(event) => {
              const start = touch.current;
              touch.current = null;
              if (!start || images.length < 2) return;
              const x = event.clientX - start.x;
              const y = event.clientY - start.y;
              if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y) * 1.25)
                move(x < 0 ? 1 : -1);
            }}
          >
            <ResponsiveImage
              key={index}
              asset={{ ...active, priority: 'high' }}
              locale={locale}
              sizes={sizes}
            />
          </div>
          <figcaption key={animated ? index : undefined}>
            {captions?.[index] ?? (
              <p className="caption">{active.alt[locale]}</p>
            )}
          </figcaption>
        </figure>
        <div className="lightbox-controls">
          {images.length > 1 && (
            <button
              className="icon-button"
              type="button"
              onClick={() => move(-1)}
              aria-label={labels.previousImage}
            >
              <ChevronLeft aria-hidden="true" />
            </button>
          )}
          <p className="caption" aria-live="polite" aria-atomic="true">
            {count}
          </p>
          {images.length > 1 && (
            <button
              className="icon-button"
              type="button"
              onClick={() => move(1)}
              aria-label={labels.nextImage}
            >
              <ChevronRight aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}

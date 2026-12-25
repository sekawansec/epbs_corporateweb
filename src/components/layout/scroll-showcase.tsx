'use client';

import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { EditorialImage } from '@/components/media/editorial-image';
import type { ImageAsset } from '@/types/asset';
import type { Locale } from '@/types/locale';

export type ShowcaseItem = {
  number: string;
  title: string;
  description: string;
  image: ImageAsset;
  detail?: string;
};

export function ScrollShowcase({
  items,
  label,
  action,
  locale,
  kind,
}: {
  items: ShowcaseItem[];
  label: string;
  action?: string;
  locale: Locale;
  kind: 'journey' | 'capabilities';
}) {
  const root = useRef<HTMLDivElement>(null);
  const pending = useRef<(() => void) | null>(null);
  const [active, setActive] = useState(0);
  const [enhanced, setEnhanced] = useState(false);
  const current = items[active];
  const activate = useCallback((index: number) => {
    pending.current?.();
    pending.current = null;
    const image = root.current
      ?.querySelectorAll<HTMLElement>('.showcase-slide')
      [index]?.querySelector('img');
    if (!image || image.complete) {
      setActive(index);
      return;
    }
    image.loading = 'eager';
    const done = () => {
      if (pending.current !== cleanup) return;
      cleanup();
      pending.current = null;
      setActive(index);
    };
    const cleanup = () => {
      image.removeEventListener('load', done);
      image.removeEventListener('error', done);
    };
    image.addEventListener('load', done);
    image.addEventListener('error', done);
    pending.current = cleanup;
  }, []);

  useLayoutEffect(() => {
    const element = root.current;
    if (!element || items.length < 2) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(
      '(min-width: 1100px) and (min-height: 760px) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
      () => {
        setEnhanced(true);
        const steps = gsap.utils.toArray<HTMLElement>(
          '.showcase-step',
          element,
        );
        const triggers = steps.map((step, index) =>
          ScrollTrigger.create({
            trigger: step,
            start: 'top 55%',
            end: 'bottom 55%',
            onEnter: () => activate(index),
            onEnterBack: () => activate(index),
          }),
        );
        const sync = () => {
          const index = steps.findLastIndex(
            (step) =>
              step.getBoundingClientRect().top <= window.innerHeight * 0.55,
          );
          activate(Math.max(0, index));
        };
        const progress =
          element.querySelector<HTMLElement>('.showcase-progress');
        const progressTrigger = ScrollTrigger.create({
          trigger: element.querySelector('.showcase-steps'),
          start: 'top 55%',
          end: 'bottom 55%',
          onUpdate: (self) => {
            if (progress) gsap.set(progress, { scaleX: self.progress });
          },
        });
        const frame = requestAnimationFrame(() => {
          ScrollTrigger.refresh();
          sync();
        });
        const images = element.querySelectorAll('img');
        const refresh = () => ScrollTrigger.refresh();
        images.forEach((image) => image.addEventListener('load', refresh));
        sync();
        return () => {
          cancelAnimationFrame(frame);
          progressTrigger.kill();
          if (progress) gsap.set(progress, { clearProps: 'transform' });
          triggers.forEach((trigger) => trigger.kill());
          images.forEach((image) => image.removeEventListener('load', refresh));
          pending.current?.();
          pending.current = null;
          setEnhanced(false);
        };
      },
    );
    return () => {
      pending.current?.();
      media.revert();
    };
  }, [items.length, activate]);

  useLayoutEffect(() => {
    if (!enhanced || !root.current) return;
    const timeline = gsap.timeline();
    const currentText = root.current.querySelectorAll(
      '.showcase-current .showcase-index, .showcase-current h3',
    );
    if (currentText.length)
      timeline.fromTo(
        currentText,
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: 0.62,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform',
        },
      );
    const currentCopy = root.current.querySelectorAll(
      '.showcase-current p, .showcase-current a',
    );
    if (currentCopy.length)
      timeline.fromTo(
        currentCopy,
        { y: 18, opacity: 0.7 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
        0.18,
      );
    const activeFrame = root.current.querySelector(
      '.showcase-media [data-active-slide] .editorial-frame',
    );
    if (activeFrame)
      timeline.fromTo(
        activeFrame,
        { clipPath: active % 2 ? 'inset(0 0 0 24%)' : 'inset(0 24% 0 0)' },
        {
          clipPath: 'inset(0 0 0 0)',
          duration: 0.76,
          ease: 'power2.inOut',
          clearProps: 'clipPath',
        },
        0,
      );
    const activeCaption = root.current.querySelector(
      '.showcase-media [data-active-slide] figcaption',
    );
    if (activeCaption)
      timeline.fromTo(
        activeCaption,
        { y: 10 },
        { y: 0, duration: 0.4, ease: 'power2.out', clearProps: 'transform' },
        0.4,
      );
    return () => {
      timeline.kill();
    };
  }, [active, enhanced]);

  const select = (index: number) => {
    activate(index);
    if (enhanced)
      root.current
        ?.querySelectorAll('.showcase-step')
        [index]?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  };

  return (
    <div
      ref={root}
      className="scroll-showcase"
      data-enhanced={enhanced || undefined}
      data-kind={kind}
    >
      <div className="showcase-stage">
        <div className="showcase-copy">
          <p className="eyebrow">{label}</p>
          <div className="showcase-current" aria-live="polite">
            <span className="showcase-index-mask">
              <span className="showcase-index" aria-hidden="true">
                {current.number}
              </span>
            </span>
            <div className="showcase-title-mask">
              <h3>{current.title}</h3>
            </div>
            <p>{current.description}</p>
            {current.detail && action && (
              <a href={current.detail} className="showcase-link">
                {action}
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            )}
          </div>
          <div className="showcase-controls" role="group" aria-label={label}>
            {items.map((item, index) => (
              <button
                key={item.number + index}
                type="button"
                className="showcase-control"
                aria-label={item.number + ' - ' + item.title}
                aria-current={active === index ? 'step' : undefined}
                onClick={() => select(index)}
              >
                <span>{item.number}</span>
                <span>{item.title}</span>
              </button>
            ))}
            <span
              className="showcase-progress"
              aria-hidden="true"
              style={
                {
                  '--showcase-progress': (active + 1) / items.length,
                } as CSSProperties
              }
            />
          </div>
        </div>
        <div className="showcase-media">
          {items.map((item, index) => (
            <div
              key={item.number + index}
              className="showcase-slide"
              data-active-slide={active === index || undefined}
              aria-hidden={active !== index}
            >
              <EditorialImage
                asset={item.image}
                locale={locale}
                sizes="(min-width: 1440px) 700px, (min-width: 1100px) 50vw, 100vw"
              />
              <span className="showcase-media-index" aria-hidden="true">
                {item.number} / {items.length.toString().padStart(2, '0')}
              </span>
            </div>
          ))}
        </div>
      </div>
      <ol className="showcase-steps" role="list" aria-hidden={enhanced}>
        {items.map((item, index) => (
          <li className="showcase-step" key={item.number + index}>
            <div className="showcase-step-media">
              <EditorialImage
                asset={item.image}
                locale={locale}
                sizes="(min-width: 1440px) 800px, (min-width: 768px) 60vw, 100vw"
              />
            </div>
            <div className="showcase-step-copy">
              <span className="showcase-step-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              {item.detail && action && (
                <a href={item.detail} tabIndex={enhanced ? -1 : undefined}>
                  {action}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

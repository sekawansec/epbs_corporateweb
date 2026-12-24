'use client';
import { useEffect, useRef, useState } from 'react';
import { ResponsiveImage } from './responsive-image';
import type { VideoAsset } from '@/types/asset';
import type { Locale } from '@/types/locale';
type Connection = EventTarget & { saveData?: boolean; effectiveType?: string };
export function HeroVideo({
  asset,
  locale,
}: {
  asset: VideoAsset;
  locale: Locale;
}) {
  const container = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const data = matchMedia('(prefers-reduced-data: reduce)');
    const connection = (navigator as Navigator & { connection?: Connection })
      .connection;
    let visible = false;
    function update() {
      const allowed =
        visible &&
        !document.hidden &&
        !motion.matches &&
        !data.matches &&
        !connection?.saveData &&
        !['slow-2g', '2g'].includes(connection?.effectiveType ?? '');
      setEnabled(allowed);
      if (!allowed) setPlaying(false);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    if (container.current) observer.observe(container.current);
    motion.addEventListener('change', update);
    data.addEventListener('change', update);
    connection?.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', update);
      data.removeEventListener('change', update);
      connection?.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);
  function stop() {
    video.current?.pause();
    setPlaying(false);
    setFailed(true);
  }
  return (
    <div ref={container} className="hero-video">
      <ResponsiveImage asset={asset.poster} locale={locale} />
      {enabled && !failed && (
        <video
          ref={video}
          muted
          playsInline
          loop
          autoPlay
          controls
          preload="none"
          aria-label={asset.poster.alt[locale]}
          style={{ opacity: playing ? 1 : 0 }}
          onCanPlay={() => {
            video.current?.play().catch(stop);
          }}
          onPlaying={() => setPlaying(true)}
          onError={stop}
        >
          <source src={asset.src} type={asset.type} />
        </video>
      )}
    </div>
  );
}

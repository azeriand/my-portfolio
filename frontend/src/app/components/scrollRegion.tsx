'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

const HIDE_AFTER_MS = 800;

/**
 * The page's scrolling region. The scrollbar is invisible by default and only
 * appears while the user is scrolling (styles in globals.css: .scroll-region).
 */
export default function ScrollRegion({ className = '', children }: { className?: string; children: ReactNode }) {
  const [scrolling, setScrolling] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const onScroll = () => {
    setScrolling(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setScrolling(false), HIDE_AFTER_MS);
  };

  return (
    <div className={`scroll-region ${className}`} data-scrolling={scrolling} onScroll={onScroll}>
      {children}
    </div>
  );
}

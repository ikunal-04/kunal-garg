'use client';

import { useEffect } from 'react';
import { links } from './data';

const targets: Record<string, string> = {
  r: links.resume,
  g: links.github,
  l: links.linkedin,
};

export function Shortcuts() {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || e.repeat) return;
      const el = e.target as HTMLElement | null;
      if (el?.closest('input, textarea, select, [contenteditable="true"]'))
        return;
      const href = targets[e.key.toLowerCase()];
      if (href) window.open(href, '_blank', 'noopener,noreferrer');
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return null;
}

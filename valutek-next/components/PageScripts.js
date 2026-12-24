"use client";
import { useEffect } from 'react';

// Loads the page's scripts one after another (same order as the original static pages),
// then runs everything queued with window.__onReady (the old DOMContentLoaded handlers).
function load(src) {
  return new Promise((resolve) => {
    const s = document.createElement('script');
    s.src = src;
    s.async = false;
    s.dataset.pageScript = '1';
    s.onload = s.onerror = () => resolve();
    document.body.appendChild(s);
  });
}

export default function PageScripts({ scripts }) {
  useEffect(() => {
    let cancelled = false;
    const queue = [];
    window.__onReady = (fn) => queue.push(fn);
    (async () => {
      for (const src of scripts) {
        if (cancelled) return;
        await load(src);
      }
      if (cancelled) return;
      window.__onReady = (fn) => fn();
      queue.forEach((fn) => fn());
    })();
    return () => { cancelled = true; };
  }, [scripts]);
  return null;
}

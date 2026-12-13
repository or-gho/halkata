import { useEffect, useRef, useState } from "react";

export function useHidScanner({
  onScan,
  minBurstChars = 4,
  maxBurstChars = 128,
  maxInterKeystrokeMs = 45,
  enabled = true,
}: {
  onScan: (code: string) => void;
  minBurstChars?: number;
  maxBurstChars?: number;
  maxInterKeystrokeMs?: number;
  enabled?: boolean;
}) {
  const [lastScan, setLastScan] = useState('');
  const bufferRef = useRef('');
  const overflowRef = useRef(false);
  const lastKeyTimeRef = useRef(0);

  useEffect(() => {
    if (!enabled) return;
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const active = document.activeElement;
      if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || (active as HTMLElement).isContentEditable)) return;

      const now = Date.now();
      const interMs = now - lastKeyTimeRef.current;
      lastKeyTimeRef.current = now;
      if (interMs > maxInterKeystrokeMs) { bufferRef.current = ''; overflowRef.current = false; }

      if (e.key === 'Enter') {
        const code = bufferRef.current.trim();
        const overflowed = overflowRef.current;
        bufferRef.current = '';
        overflowRef.current = false;
        if (!overflowed && code.length >= minBurstChars) {
          setLastScan(code);
          onScan(code);
          e.preventDefault();
        }
        return;
      }
      if (e.key.length === 1) {
        // Bounded burst (airlock): never grow bufferRef past maxBurstChars;
        // an over-long burst is discarded on Enter instead of scanning garbage.
        if (bufferRef.current.length >= maxBurstChars) overflowRef.current = true;
        else if (!overflowRef.current) bufferRef.current += e.key;
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onScan, minBurstChars, maxBurstChars, maxInterKeystrokeMs, enabled]);

  return { lastScan };
}

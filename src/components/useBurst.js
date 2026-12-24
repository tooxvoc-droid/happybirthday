"use client";

import { useCallback, useRef, useState } from "react";

/**
 * Efek hati beterbangan.
 * `const [burst, burstLayer] = useBurst()`, render `burstLayer`,
 * lalu panggil `burst(jumlah, warna)` dari event handler.
 */
export default function useBurst(symbols = ["♥", "✦"]) {
  const [particles, setParticles] = useState([]);
  const nextId = useRef(0);

  const burst = useCallback(
    (count, colors) => {
      const batch = Array.from({ length: count }, (_, i) => ({
        id: nextId.current++,
        symbol: symbols[i % symbols.length],
        style: {
          left: `${12 + Math.random() * 76}%`,
          fontSize: 13 + Math.random() * 12,
          color: colors[i % colors.length],
          animationDuration: `${1 + Math.random() * 0.8}s`,
        },
      }));
      setParticles((current) => [...current, ...batch]);
    },
    [symbols],
  );

  const remove = (id) =>
    setParticles((current) => current.filter((p) => p.id !== id));

  const layer = (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 mx-auto max-w-md overflow-hidden"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute bottom-20 animate-heart-burst leading-none"
          style={p.style}
          onAnimationEnd={() => remove(p.id)}
        >
          {p.symbol}
        </span>
      ))}
    </div>
  );

  return [burst, layer];
}

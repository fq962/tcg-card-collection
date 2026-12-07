"use client";

import { useCallback, useEffect, useRef } from "react";

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

/**
 * Inclinación 3D que sigue al cursor o al dedo (Pointer Events cubre mouse,
 * touch y lápiz). Escribe variables CSS directamente en el elemento para no
 * re-renderizar en cada movimiento:
 *   --rx / --ry  rotación en grados
 *   --mx / --my  posición del puntero en % (para brillo/holo)
 *   --dist       0 en el centro → 1 en las esquinas
 */
export function useTilt<T extends HTMLElement>(maxDeg = 16) {
  const ref = useRef<T>(null);
  const frame = useRef(0);

  const update = useCallback(
    (clientX: number, clientY: number) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = clamp((clientX - rect.left) / rect.width);
      const py = clamp((clientY - rect.top) / rect.height);

      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        el.style.setProperty("--rx", `${((0.5 - py) * 2 * maxDeg).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${((px - 0.5) * 2 * maxDeg).toFixed(2)}deg`);
        el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
        el.style.setProperty("--dist", Math.min(1, Math.hypot(px - 0.5, py - 0.5) * 2).toFixed(3));
        el.dataset.active = "";
      });
    },
    [maxDeg],
  );

  const reset = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    delete el.dataset.active;
    for (const prop of ["--rx", "--ry", "--mx", "--my", "--dist"]) {
      el.style.removeProperty(prop);
    }
  }, []);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const handlers = {
    onPointerDown: (e: React.PointerEvent<T>) => {
      // Mantiene el seguimiento aunque el dedo salga del borde de la carta.
      e.currentTarget.setPointerCapture(e.pointerId);
      update(e.clientX, e.clientY);
    },
    onPointerMove: (e: React.PointerEvent<T>) => update(e.clientX, e.clientY),
    onPointerUp: reset,
    onPointerCancel: reset,
    onPointerLeave: reset,
  };

  return { ref, handlers };
}

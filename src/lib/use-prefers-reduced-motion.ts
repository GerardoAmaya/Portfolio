"use client";

import * as React from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/**
 * Si el sistema pide menos movimiento. A diferencia de `useReducedMotion` de
 * Motion, en la hidratación devuelve lo mismo que el servidor (false) y se
 * actualiza justo después; así el HTML del servidor y el del cliente coinciden
 * y React no lanza el error de hidratación (#418).
 */
export function usePrefersReducedMotion() {
  return React.useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false
  );
}

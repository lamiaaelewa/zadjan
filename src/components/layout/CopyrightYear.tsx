"use client";

import { useSyncExternalStore } from "react";

// The year never changes often enough to be worth watching while the page is open.
const subscribe = () => () => {};

/**
 * The current year, read from the visitor's clock.
 * `buildYear` is what the static HTML shows. React also uses it while hydrating, so the two match,
 * and then renders again with today's year.
 */
export function CopyrightYear({ buildYear }: { buildYear: number }) {
  return useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => buildYear,
  );
}

"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * True only after client hydration. Used to defer rendering of
 * client-only state (persisted store values, theme) until the client
 * snapshot is available, avoiding SSR/CSR hydration mismatches without
 * triggering a setState-in-effect render cascade.
 */
export function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

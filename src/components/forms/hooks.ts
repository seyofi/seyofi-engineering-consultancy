'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';

const noSubscription = () => () => {};

/** False in the prerendered HTML, true once the page is interactive. */
export const useHydrated = () => useSyncExternalStore(noSubscription, () => true, () => false);

/** The query string, empty during prerendering. */
export const useQuery = () => useSyncExternalStore(noSubscription, () => window.location.search, () => '');

/** Moves focus to the error summary each time a submit fails. */
export function useErrorFocus() {
  const ref = useRef<HTMLDivElement>(null);
  const [failures, setFailures] = useState(0);
  useEffect(() => {
    if (failures > 0) ref.current?.focus();
  }, [failures]);
  return [ref, useCallback(() => setFailures((count) => count + 1), [])] as const;
}

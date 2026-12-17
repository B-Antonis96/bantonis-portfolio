'use client';

import { useSyncExternalStore } from 'react';

////////////////////////////////
//// REQUESTED PATH HELPERS ///
////////////////////////////////

// The path never changes while the 404 page is open, so there is nothing to subscribe to.
function subscribe() {
  return () => {};
}

// Method getSnapshot: Reads the path the visitor asked for, without the leading slash.
function getSnapshot() {
  return decodeURIComponent(window.location.pathname).replace(/^\/+|\/+$/g, '') || '.';
}

/////////////////////////////////
//// REQUESTED PATH COMPONENT ///
/////////////////////////////////

// Component RequestedPath: Shows the missing path in the 404 terminal; the static HTML shows the fallback.
export default function RequestedPath({ fallback }: { fallback: string }) {
  return useSyncExternalStore(subscribe, getSnapshot, () => fallback);
}

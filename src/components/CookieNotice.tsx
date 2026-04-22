'use client';

import { useSyncExternalStore } from 'react';
import Button from 'react-bootstrap/Button';

const STORAGE_KEY = 'cookie-notice-dismissed';
const NOTICE_EVENT = 'portfolio-cookie-notice-change';

function subscribe(onStoreChange: () => void) {
  if (typeof window === 'undefined') {
    return () => {};
  }

  const handleChange = () => onStoreChange();
  window.addEventListener(NOTICE_EVENT, handleChange);

  return () => {
    window.removeEventListener(NOTICE_EVENT, handleChange);
  };
}

function getSnapshot() {
  if (typeof window === 'undefined') {
    return false;
  }

  try {
    // The banner only needs to stay dismissed for the current browser session.
    return !window.sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return true;
  }
}

export default function CookieNotice() {
  const visible = useSyncExternalStore(subscribe, getSnapshot, () => false);

  function dismiss() {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Ignore storage failures and fall back to showing the notice again next render.
    }
    window.dispatchEvent(new Event(NOTICE_EVENT));
  }

  if (!visible) return null;

  return (
    <div className="cookie-banner glass">
      <div className="cookie-text">
        <strong>Quick note:</strong> No tracking cookies are used on this site. This banner is just here to satisfy legal requirements and to let you know that I care about your privacy.
      </div>
      <div className="cookie-actions">
        <Button size="sm" className="btn-amber" onClick={dismiss}>
          Dismiss
        </Button>
      </div>
    </div>
  );
}

'use client';

import { useSyncExternalStore } from 'react';
import Button from 'react-bootstrap/Button';
import { cookieNoticeContent } from '@/data/site';

const STORAGE_KEY = 'cookie-notice-dismissed';
const NOTICE_EVENT = 'portfolio-cookie-notice-change';

////////////////////////////////////
//// COOKIE NOTICE STORE HELPERS ///
////////////////////////////////////

// Method subscribe: Listens for local cookie banner changes for useSyncExternalStore.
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

// Method getSnapshot: Determines whether the notice should be visible in this browser session.
function getSnapshot() {
  if (typeof window === 'undefined') {
    return false;
  }

  try {
    return !window.sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return true;
  }
}

/////////////////////////////////
//// COOKIE NOTICE COMPONENT ///
/////////////////////////////////

// Component CookieNotice: Shows a session-bound privacy banner with a dismiss action.
export default function CookieNotice() {
  const visible = useSyncExternalStore(subscribe, getSnapshot, () => false);

  // Method dismiss: Stores the dismiss state and notifies active listeners immediately.
  function dismiss() {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Block storageFallback: If storage fails, the banner may return on the next render.
    }
    window.dispatchEvent(new Event(NOTICE_EVENT));
  }

  if (!visible) return null;

  return (
    <div className="cookie-banner glass">
      <div className="cookie-text">
        <strong>{cookieNoticeContent.title}</strong> {cookieNoticeContent.body}
      </div>
      <div className="cookie-actions">
        <Button size="sm" className="btn-amber" onClick={dismiss}>
          {cookieNoticeContent.dismissLabel}
        </Button>
      </div>
    </div>
  );
}

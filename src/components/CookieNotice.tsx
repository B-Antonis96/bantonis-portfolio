'use client';

import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';

const STORAGE_KEY = 'cookie-notice-dismissed';

export default function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const dismissed = sessionStorage.getItem(STORAGE_KEY);
      if (!dismissed) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  function dismiss() {
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // ignore
    }
    setVisible(false);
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

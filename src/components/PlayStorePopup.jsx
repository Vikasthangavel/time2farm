import React, { useEffect, useState } from 'react';
import { X, ExternalLink, Smartphone, Sparkles } from 'lucide-react';

const PLAYSTORE_URL = 'https://play.google.com/store/apps/details?id=com.vikast.time2farm';
const DISMISS_KEY = 't2f_playstore_popup_dismissed_at';
const SNOOZE_DURATION_MS = 12 * 60 * 60 * 1000; // 12 hours

const isStandaloneOrApp = () => {
  if (typeof window === 'undefined') return false;
  const standalone =
    window.matchMedia?.('(display-mode: standalone)')?.matches ||
    window.navigator?.standalone === true;
  const androidApp =
    typeof document !== 'undefined' &&
    document.referrer?.includes('android-app://');
  return Boolean(standalone || androidApp);
};

export default function PlayStorePopup() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isStandaloneOrApp()) return;

    try {
      const dismissedAt = localStorage.getItem(DISMISS_KEY);
      if (dismissedAt && Date.now() - Number(dismissedAt) < SNOOZE_DURATION_MS) {
        return;
      }
    } catch {
      // Ignore storage access errors
    }

    const timer = setTimeout(() => {
      setVisible(true);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      // Ignore storage access errors
    }
  };

  const handleOpenPlayStore = () => {
    dismiss();
  };

  return (
    <div
      className="playstore-overlay"
      onClick={dismiss}
      role="dialog"
      aria-modal="true"
      aria-labelledby="playstore-popup-title"
    >
      <div
        className="playstore-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="playstore-close"
          onClick={dismiss}
          aria-label="Close Play Store popup"
        >
          <X size={18} />
        </button>

        <div className="playstore-header">
          <div className="playstore-logo-wrap">
            <img src="/logo.png" alt="Time2Farm" className="playstore-logo" />
          </div>
          <div className="playstore-badge">
            <Sparkles size={13} />
            <span>Official Android App</span>
          </div>
        </div>

        <h2 id="playstore-popup-title" className="playstore-title">
          Switch to the Time2Farm App
        </h2>
        <p className="playstore-subtitle">
          Enjoy a smoother, faster farming experience on Android with instant notifications, WhatsApp receipt sharing, and offline-friendly tracking.
        </p>

        <div className="playstore-highlights">
          <span className="playstore-chip">
            <Smartphone size={13} /> Smoother & Faster
          </span>
          <span className="playstore-chip">WhatsApp Bills</span>
          <span className="playstore-chip">Smart Reminders</span>
        </div>

        <div className="playstore-actions">
          <a
            href={PLAYSTORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleOpenPlayStore}
            className="playstore-btn-primary"
            id="playstore-redirect-btn"
          >
            <span>Open in Google Play Store</span>
            <ExternalLink size={16} />
          </a>

          <button
            type="button"
            className="playstore-btn-secondary"
            onClick={dismiss}
            id="playstore-continue-web-btn"
          >
            Continue on Web
          </button>
        </div>
      </div>
    </div>
  );
}

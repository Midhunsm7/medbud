'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, X } from 'lucide-react';
import { usePwaInstall } from '@/hooks/usePwaInstall';

const DISMISS_KEY = 'pwa-install-dismissed';
const DISMISS_DAYS = 7;

// "Not now" now expires after a week instead of hiding the prompt forever.
// The old permanent value ('true') is treated as expired.
function isDismissedRecently(): boolean {
  try {
    const raw = localStorage.getItem(DISMISS_KEY);
    if (!raw) return false;
    const ts = Number(raw);
    if (!ts) {
      localStorage.removeItem(DISMISS_KEY);
      return false;
    }
    return Date.now() - ts < DISMISS_DAYS * 24 * 60 * 60 * 1000;
  } catch {
    return false;
  }
}

function rememberDismissal() {
  try {
    localStorage.setItem(DISMISS_KEY, String(Date.now()));
  } catch {
    /* storage unavailable - ignore */
  }
}

export default function InstallPrompt() {
  const { canPrompt, isInstalled, isIOS, promptInstall } = usePwaInstall();
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    if (isInstalled || isDismissedRecently()) return;

    if (canPrompt) {
      setShowPrompt(true);
      return;
    }

    // iOS never fires beforeinstallprompt, so show our banner after 3 seconds
    if (isIOS) {
      const timer = setTimeout(() => setShowPrompt(true), 3000);
      return () => clearTimeout(timer);
    }
  }, [canPrompt, isInstalled, isIOS]);

  const handleInstall = async () => {
    if (canPrompt) {
      const outcome = await promptInstall();
      if (outcome === 'dismissed') rememberDismissal();
      setShowPrompt(false);
      return;
    }

    if (isIOS) {
      alert('To install this app:\n1. Tap the Share button\n2. Scroll down and tap "Add to Home Screen"');
    }
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    rememberDismissal();
  };

  if (!showPrompt || isInstalled) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-md z-50"
      >
        <div className="bg-white rounded-2xl shadow-2xl border-2 border-blue-200 p-4">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 p-2 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl">
              <Download className="w-6 h-6 text-white" />
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-gray-900 mb-1">Install MediReminder</h3>
              <p className="text-sm text-gray-600 mb-3">
                Install our app for quick access and offline support!
              </p>

              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleInstall}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg font-medium text-sm hover:shadow-lg transition-all"
                >
                  Install
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleDismiss}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium text-sm hover:bg-gray-200 transition-colors"
                >
                  Not now
                </motion.button>
              </div>
            </div>

            <button
              onClick={handleDismiss}
              aria-label="Dismiss"
              className="flex-shrink-0 p-1 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
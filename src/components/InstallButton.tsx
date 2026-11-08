'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download } from 'lucide-react';
import { usePwaInstall } from '@/hooks/usePwaInstall';

/**
 * Always-visible "Install App" button (hidden once the app is installed).
 * - If the browser allows it, it opens the native install dialog.
 * - Otherwise it shows short manual instructions for the user's browser.
 */
export default function InstallButton() {
  const { canPrompt, isInstalled, isIOS, promptInstall } = usePwaInstall();
  const [showHelp, setShowHelp] = useState(false);

  if (isInstalled) return null;

  const handleClick = async () => {
    if (canPrompt) {
      setShowHelp(false);
      await promptInstall();
      return;
    }
    setShowHelp((v) => !v);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45 }}
      className="mt-4 flex flex-col items-center"
    >
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleClick}
        className="px-8 py-4 bg-white text-blue-700 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all border-2 border-blue-200 flex items-center gap-2"
      >
        <Download className="w-5 h-5" />
        Install App
      </motion.button>

      <AnimatePresence>
        {showHelp && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 max-w-md overflow-hidden rounded-xl bg-blue-50 px-4 py-3 text-left text-sm text-blue-900"
          >
            {isIOS ? (
              <p>
                On iPhone/iPad: tap the <strong>Share</strong> button in Safari,
                then choose <strong>Add to Home Screen</strong>.
              </p>
            ) : (
              <p>
                Your browser hasn&apos;t offered the install dialog yet. Open the
                browser menu and choose <strong>Install app</strong> (or{' '}
                <strong>Add to Home screen</strong> on a phone). On desktop
                Chrome, you can also use the install icon at the right end of
                the address bar. If it isn&apos;t listed, the app may already be
                installed on this device.
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
'use client';

import { useCallback, useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

declare global {
  interface Window {
    // Captured by the early inline script in layout.tsx so the event is never
    // missed, even if Chrome fires it before React has hydrated.
    __pwaInstallEvent?: BeforeInstallPromptEvent | null;
  }
}

function detectStandalone(): boolean {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function detectIOS(): boolean {
  return (
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    // iPadOS reports itself as a Mac
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
}

export type InstallOutcome = 'accepted' | 'dismissed' | 'unavailable';

export function usePwaInstall() {
  const [canPrompt, setCanPrompt] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    setIsInstalled(detectStandalone());
    setIsIOS(detectIOS());
    setCanPrompt(!!window.__pwaInstallEvent);

    const onAvailable = () => setCanPrompt(!!window.__pwaInstallEvent);
    const onInstalled = () => {
      setIsInstalled(true);
      setCanPrompt(false);
    };

    window.addEventListener('pwa-install-available', onAvailable);
    window.addEventListener('pwa-installed', onInstalled);
    return () => {
      window.removeEventListener('pwa-install-available', onAvailable);
      window.removeEventListener('pwa-installed', onInstalled);
    };
  }, []);

  const promptInstall = useCallback(async (): Promise<InstallOutcome> => {
    const evt = window.__pwaInstallEvent;
    if (!evt) return 'unavailable';

    await evt.prompt();
    const { outcome } = await evt.userChoice;

    // The event can only be used once
    window.__pwaInstallEvent = null;
    setCanPrompt(false);
    return outcome;
  }, []);

  return { canPrompt, isInstalled, isIOS, promptInstall };
}
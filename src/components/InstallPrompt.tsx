"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "privetik-install-dismissed";

export default function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isIOSSafari, setIsIOSSafari] = useState(false);
  const [show, setShow] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (localStorage.getItem(DISMISS_KEY)) return;

    // Already running as installed PWA — don't prompt
    if (window.matchMedia("(display-mode: standalone)").matches) return;

    const ua = navigator.userAgent;
    const isIOS = /iPhone|iPad|iPod/.test(ua) && !("MSStream" in window);
    const isSafari = /Safari/.test(ua) && !/Chrome|CriOS|FxiOS/.test(ua);

    if (isIOS && isSafari) {
      setIsIOSSafari(true);
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    return () => window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
  }, []);

  useEffect(() => {
    if (!pathname?.startsWith("/app")) return;
    if (localStorage.getItem(DISMISS_KEY)) return;

    const hasReason = deferredPrompt !== null || isIOSSafari;
    if (!hasReason) return;

    const timer = setTimeout(() => setShow(true), 4000);
    return () => clearTimeout(timer);
  }, [pathname, deferredPrompt, isIOSSafari]);

  const dismiss = () => {
    localStorage.setItem(DISMISS_KEY, "1");
    setShow(false);
  };

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setShow(false);
    setDeferredPrompt(null);
  };

  if (!show) return null;

  if (deferredPrompt) {
    return (
      <div className="fixed bottom-0 inset-x-0 z-50 p-4" style={{ paddingBottom: "max(1rem, calc(0.75rem + env(safe-area-inset-bottom)))" }}>
        <div className="bg-white rounded-3xl shadow-2xl border border-blue-100 p-5 max-w-sm mx-auto">
          <div className="flex items-start gap-4">
            <div className="text-4xl flex-shrink-0" aria-hidden="true">🐻</div>
            <div className="flex-1 min-w-0">
              <p className="font-black text-gray-800 text-lg leading-tight">התקינו את Privetik</p>
              <p className="text-gray-500 text-sm mt-1 leading-snug">
                הוסיפו למסך הבית כדי ללמוד בכל יום
              </p>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button
              onClick={handleInstall}
              className="flex-1 bg-blue-500 hover:bg-blue-600 active:scale-95 text-white font-black py-3 rounded-2xl text-base transition-all shadow-[0_3px_0_0_#1d4ed8] active:shadow-none active:translate-y-0.5"
            >
              התקנה
            </button>
            <button
              onClick={dismiss}
              className="px-5 py-3 text-gray-400 hover:text-gray-600 font-medium text-sm rounded-2xl hover:bg-gray-50 transition-all"
            >
              אחר כך
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (isIOSSafari) {
    return (
      <div className="fixed bottom-0 inset-x-0 z-50 p-4" style={{ paddingBottom: "max(1rem, calc(0.75rem + env(safe-area-inset-bottom)))" }}>
        <div className="bg-white rounded-3xl shadow-2xl border border-blue-100 p-5 max-w-sm mx-auto">
          <div className="flex items-start gap-3">
            <div className="text-3xl flex-shrink-0" aria-hidden="true">📱</div>
            <div className="flex-1 min-w-0">
              <p className="font-black text-gray-800 text-base leading-tight">התקינו את Privetik</p>
              <p className="text-gray-600 text-sm mt-1 leading-snug">
                באייפון: לחצו על{" "}
                <span className="font-bold">שיתוף</span>{" "}
                <span aria-label="כפתור שיתוף">⎙</span>{" "}
                ואז <span className="font-bold">&apos;הוסף למסך הבית&apos;</span>
              </p>
            </div>
            <button
              onClick={dismiss}
              className="text-gray-300 hover:text-gray-500 text-xl leading-none flex-shrink-0 p-1 rounded-xl transition-colors"
              aria-label="סגור"
            >
              ✕
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
